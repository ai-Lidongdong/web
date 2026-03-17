(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web3/web3_simple_demo/web/app/nft/page.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "buy_now": "page-module__Z7tJ0a__buy_now",
  "detail": "page-module__Z7tJ0a__detail",
  "last_sale": "page-module__Z7tJ0a__last_sale",
  "nft_img": "page-module__Z7tJ0a__nft_img",
  "nft_info": "page-module__Z7tJ0a__nft_info",
  "nft_item": "page-module__Z7tJ0a__nft_item",
  "nft_item_active": "page-module__Z7tJ0a__nft_item_active",
  "nft_list": "page-module__Z7tJ0a__nft_list",
  "nft_title": "page-module__Z7tJ0a__nft_title",
  "operate": "page-module__Z7tJ0a__operate",
  "opt_list": "page-module__Z7tJ0a__opt_list",
  "platform_name": "page-module__Z7tJ0a__platform_name",
  "select": "page-module__Z7tJ0a__select",
  "single_line": "page-module__Z7tJ0a__single_line",
  "top": "page-module__Z7tJ0a__top",
  "wrap": "page-module__Z7tJ0a__wrap",
});
}),
"[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "address": "index-module__LnmBpq__address",
  "connect_text": "index-module__LnmBpq__connect_text",
  "line": "index-module__LnmBpq__line",
  "logined": "index-module__LnmBpq__logined",
  "logout": "index-module__LnmBpq__logout",
  "logout_icon": "index-module__LnmBpq__logout_icon",
  "nft_header": "index-module__LnmBpq__nft_header",
  "unlogin": "index-module__LnmBpq__unlogin",
  "user": "index-module__LnmBpq__user",
  "wallet_box": "index-module__LnmBpq__wallet_box",
  "wallet_icon": "index-module__LnmBpq__wallet_icon",
});
}),
"[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 页面头部
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$dropdown$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dropdown$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/dropdown/index.js [app-client] (ecmascript) <export default as Dropdown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$layout$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/layout/index.js [app-client] (ecmascript) <export default as Layout>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$copy$2d$to$2d$clipboard$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-copy-to-clipboard/lib/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$DownOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DownOutlined$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@ant-design/icons/es/icons/DownOutlined.js [app-client] (ecmascript) <export default as DownOutlined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$LoginOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LoginOutlined$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@ant-design/icons/es/icons/LoginOutlined.js [app-client] (ecmascript) <export default as LoginOutlined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$CopyOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CopyOutlined$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@ant-design/icons/es/icons/CopyOutlined.js [app-client] (ecmascript) <export default as CopyOutlined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__u__as__usePrivy$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/usePrivy-CYAVrCyA.mjs [app-client] (ecmascript) <export u as usePrivy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/ethers.js [app-client] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.module.css [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/ContractContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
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
const { Header } = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$layout$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"];
const Logout = ()=>{
    _s();
    const { address } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "Logout.useSelector": (state)=>state.wallet
    }["Logout.useSelector"]);
    const { login, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__u__as__usePrivy$3e$__["usePrivy"])();
    const { myToken } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContracts"])();
    const [balance, setBalance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null); // balance of the user in this contract
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Logout.useEffect": ()=>{
            if (myToken) {
                getBalance();
            }
        }
    }["Logout.useEffect"], [
        myToken
    ]);
    const getBalance = async ()=>{
        try {
            const userBalance = await (myToken === null || myToken === void 0 ? void 0 : myToken.balanceOf(address)) || "0";
            const balance = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].formatUnits(userBalance, 18); // 把wei转换为eth单位
            const formattedBalance = parseFloat(balance).toFixed(2);
            console.log('formattedBalance', formattedBalance);
            setBalance(formattedBalance);
        } catch (err) {
            console.error('err:', err);
        }
    };
    const items = [
        {
            key: '1',
            label: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].logout,
                onClick: async ()=>{
                    await logout();
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$LoginOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LoginOutlined$3e$__["LoginOutlined"], {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].logout_icon
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 48,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Layout"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 48,
                        columnNumber: 69
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                lineNumber: 45,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }
    ];
    // login，connect wallet。
    const onLogin = async ()=>{
        await login();
        getBalance();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_header,
            children: address ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].logined,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: '#fff'
                        },
                        children: [
                            "Balance：",
                            balance
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 66,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$dropdown$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dropdown$3e$__["Dropdown"], {
                        menu: {
                            items
                        },
                        placement: "bottom",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].user),
                            whileHover: {
                                background: '#6c5e5eff'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wallet_icon),
                                    src: "/wallet_icon.png"
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                                    lineNumber: 69,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].address, " single_line"),
                                    style: {
                                        margin: '0 10px'
                                    },
                                    children: "".concat(address.slice(0, 6), "....").concat(address.slice(-4))
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                                    lineNumber: 70,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$copy$2d$to$2d$clipboard$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    text: address,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$CopyOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CopyOutlined$3e$__["CopyOutlined"], {
                                        style: {
                                            margin: '0 10px 0 0'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                                        lineNumber: 76,
                                        columnNumber: 37
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                                    lineNumber: 73,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$DownOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DownOutlined$3e$__["DownOutlined"], {}, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                                    lineNumber: 78,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                            lineNumber: 68,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 67,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                lineNumber: 65,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0)) : // not login
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].unlogin,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].connect_text,
                        whileHover: {
                            background: '#5f5353ff'
                        },
                        onClick: onLogin,
                        children: "Connect Wallet"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 84,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].line
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 87,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wallet_box,
                        whileHover: {
                            background: '#5f5353ff'
                        },
                        onClick: onLogin,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/unlogin_wallet.png"
                        }, void 0, false, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                            lineNumber: 89,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                        lineNumber: 88,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
                lineNumber: 83,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx",
            lineNumber: 63,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false);
};
_s(Logout, "X1G8Vl8jeO23p3KQxvJ01AAQlcA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__u__as__usePrivy$3e$__["usePrivy"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContracts"]
    ];
});
_c = Logout;
const __TURBOPACK__default__export__ = Logout;
var _c;
__turbopack_context__.k.register(_c, "Logout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/utils/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchNFTMetadata",
    ()=>fetchNFTMetadata,
    "formatTokentoEth",
    ()=>formatTokentoEth,
    "getCookie",
    ()=>getCookie,
    "onUploadJsonToPinata",
    ()=>onUploadJsonToPinata,
    "pathToMenuKey",
    ()=>pathToMenuKey,
    "timestampToDate",
    ()=>timestampToDate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/ethers.js [app-client] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/constants/index.ts [app-client] (ecmascript)");
;
;
const getCookie = (name)=>{
    // 拼接分隔符，避免匹配到包含目标名称的键（如 'username' 和 'user'）
    const cookieStr = "; ".concat(document.cookie);
    const parts = cookieStr.split("; ".concat(name, "="));
    // 若存在该 Cookie，返回解码后的值
    if (parts.length === 2) {
        return decodeURIComponent(parts.pop().split(';').shift());
    }
    // 不存在则返回 null 或空字符串
    return null;
};
const onUploadJsonToPinata = async (data)=>{
    try {
        // check this data is object or not
        if (typeof data !== 'object') {
            return null;
        }
        const formData = new FormData();
        const json = JSON.stringify(data);
        const blob = new Blob([
            json
        ]);
        const file = new File([
            blob
        ], "bob.json", {
            type: "application/json"
        });
        formData.append("file", file);
        formData.append("network", "public");
        // '/pinata' has been proxied
        const request = await fetch("/pinata/v3/files", {
            method: "POST",
            headers: {
                Authorization: "Bearer ".concat(("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJmODFiYTUxNy0wOTBkLTQ1MmYtODg3Ny01ZmMyY2U2ODU4YTkiLCJlbWFpbCI6IjE4MzcwOTU5MTkwQDE2My5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiMTBmNTE1NjBmZThiYzlhOTUzNzUiLCJzY29wZWRLZXlTZWNyZXQiOiIxODExOTdiNWU0MjY5YjJhMjRlMTQzMWJjYWVkYzExZDc3OGFhMGE5ZGM0NTA0MGQ4NTVkYjE1Zjc2OTBiZDZmIiwiZXhwIjoxNzkyMzE2MzE4fQ.4ufABi8IlR_NcW-radJfHT5QwoNu7TQIf7nv5nk407I"))
            },
            body: formData
        });
        const response = await request.json();
        return (response === null || response === void 0 ? void 0 : response.data) || {};
    } catch (error) {
        return null;
    }
};
const fetchNFTMetadata = async (tokenUri)=>{
    try {
        var _metadata_image;
        // 处理 IPFS 路径（如 ipfs://Qm... 转换为 http 链接）
        const url = tokenUri.startsWith('ipfs://') ? "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IPFS_GATEWAY"]).concat(tokenUri.slice(7)) : tokenUri;
        const response = await fetch(url);
        if (!response.ok) throw new Error('元数据加载失败');
        const metadata = await response.json();
        // 处理图片的 IPFS 路径
        if ((_metadata_image = metadata.image) === null || _metadata_image === void 0 ? void 0 : _metadata_image.startsWith('ipfs://')) {
            metadata.image = "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IPFS_GATEWAY"]).concat(metadata.image.slice(7));
        }
        return metadata;
    } catch (err) {
        console.error('加载元数据失败:', err);
        return null;
    }
};
const pathToMenuKey = (currentPath)=>{
    // 优先匹配菜单配置中的路径
    const HOME_MENU_PATHS = [
        '/nft',
        '/nft/order'
    ];
    const MY_NFT_PATHS = [
        '/nft/myNft',
        '/nft/nftDetail',
        '/nft/addNft'
    ];
    if (HOME_MENU_PATHS.includes(currentPath)) {
        return [
            '/nft'
        ];
    } else if (MY_NFT_PATHS.includes(currentPath)) {
        return [
            '/nft/myNft'
        ];
    }
    return [
        '/nft'
    ]; // 默认返回首页菜单键
};
const timestampToDate = (timestamp)=>{
    // 处理秒级时间戳（10位），转换为毫秒级
    if (!timestamp) {
        return '';
    }
    if (timestamp.toString().length === 10) {
        timestamp = timestamp * 1000;
    }
    // 创建Date对象（传入毫秒级时间戳）
    const date = new Date(timestamp);
    // 提取年、月、日（月份从0开始，需+1）
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // 补零（如3月→03）
    const day = String(date.getDate()).padStart(2, '0');
    // 提取时、分、秒
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    // 组合为YYYY-MM-DD HH:MM:SS格式
    return "".concat(year, "-").concat(month, "-").concat(day, " ").concat(hours, ":").concat(minutes, ":").concat(seconds);
};
const formatTokentoEth = function(initToken) {
    let decimals = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 18;
    const balanceA = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].formatUnits(initToken, decimals); // 把wei转换为eth单位
    const formattedBalanceA = parseFloat(balanceA).toFixed(2);
    return formattedBalanceA;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/nft/layout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__u__as__usePrivy$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/usePrivy-CYAVrCyA.mjs [app-client] (ecmascript) <export u as usePrivy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$layout$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/layout/index.js [app-client] (ecmascript) <export default as Layout>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$menu$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/menu/index.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$spin$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Spin$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/spin/index.js [app-client] (ecmascript) <export default as Spin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$UserOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserOutlined$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@ant-design/icons/es/icons/UserOutlined.js [app-client] (ecmascript) <export default as UserOutlined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$ProductOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ProductOutlined$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@ant-design/icons/es/icons/ProductOutlined.js [app-client] (ecmascript) <export default as ProductOutlined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/nft/page.module.css [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/components/NFTHeader/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/utils/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
const { Sider, Content } = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$layout$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"];
const menuItems = [
    {
        key: '/nft',
        label: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/nft",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '40px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$ProductOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ProductOutlined$3e$__["ProductOutlined"], {
                        style: {
                            marginRight: 8
                        }
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "HOME"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    " "
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                lineNumber: 19,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: '/nft/myNft',
        label: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/nft/myNft",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '40px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$ant$2d$design$2f$icons$2f$es$2f$icons$2f$UserOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserOutlined$3e$__["UserOutlined"], {
                        style: {
                            marginRight: 8
                        }
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "MY NFT"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    " "
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                lineNumber: 30,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }
];
const NFTList = (param)=>{
    let { children } = param;
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])(); // current page route pathname
    const { user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__u__as__usePrivy$3e$__["usePrivy"])(); // get connected wallet info
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wrap,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$layout$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Sider, {
                    style: {
                        height: '100vh'
                    },
                    trigger: null,
                    width: 180,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].platform_name,
                            style: {
                                display: 'flex',
                                alignItems: 'center'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: "/lds_logo.png",
                                    alt: "NFT 图片",
                                    width: 50,
                                    height: 50
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                                    lineNumber: 52,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "NFT Trade"
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$menu$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                            theme: "dark",
                            mode: "inline",
                            selectedKeys: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathToMenuKey"])(pathname),
                            style: {
                                borderRight: 0
                            },
                            items: menuItems
                        }, void 0, false, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$layout$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$components$2f$NFTHeader$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Content, {
                            style: {
                                padding: 12,
                                height: '92vh',
                                background: '#222426'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$spin$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Spin$3e$__["Spin"], {
                                spinning: false,
                                size: "large",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        borderRadius: '12px',
                                        height: '90vh',
                                        background: '#191E26'
                                    },
                                    children: children
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                                    lineNumber: 76,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
            lineNumber: 45,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/nft/layout.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(NFTList, "8oo+4NPjl92r9ezhVbHnbOq2zM8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__u__as__usePrivy$3e$__["usePrivy"]
    ];
});
_c = NFTList;
const __TURBOPACK__default__export__ = NFTList;
var _c;
__turbopack_context__.k.register(_c, "NFTList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=web3_web3_simple_demo_web_b863b9c3._.js.map