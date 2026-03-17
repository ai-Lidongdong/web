(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web3/web3_simple_demo/web/app/store/features/network/networkSlice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/store/features/network/networkSlice.ts
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "resetNetwork",
    ()=>resetNetwork,
    "selectIsNetworkReady",
    ()=>selectIsNetworkReady,
    "setChainId",
    ()=>setChainId,
    "setContractAddress",
    ()=>setContractAddress,
    "setNetworkError",
    ()=>setNetworkError,
    "setNetworkLoading",
    ()=>setNetworkLoading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
// 初始状态
const initialState = {
    chainId: '',
    CONTRACTS_ADDRESSE: {
        NFT_CONTRACT_ADDRESS: '',
        COIN_CONTRACT_ADDRESS: '',
        MARKET_CONTRACT_ADDRESS: '',
        FACTORY_CONTRACT_ADDRESS: '',
        ROUTER_CONTRACT_ADDRESS: '',
        PAIR_CONTRACT_ADDRESS: '',
        TOKENA_CONTRACT_ADDRESS: '',
        TOKENB_CONTRACT_ADDRESS: '',
        TOKENC_CONTRACT_ADDRESS: ''
    },
    isLoading: true,
    error: null
};
const networkSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'network',
    initialState,
    reducers: {
        // 更新链 ID
        setChainId: (state, action)=>{
            state.chainId = action.payload;
            state.isLoading = false;
            state.error = null;
        },
        // 更新链 ID
        setContractAddress: (state, action)=>{
            state.CONTRACTS_ADDRESSE = action.payload;
        },
        // 更新加载状态
        setNetworkLoading: (state, action)=>{
            state.isLoading = action.payload;
        },
        // 记录网络错误
        setNetworkError: (state, action)=>{
            state.error = action.payload;
            state.isLoading = false;
        },
        // 重置网络状态
        resetNetwork: (state)=>{
            state.chainId = '';
            state.CONTRACTS_ADDRESSE = {
                NFT_CONTRACT_ADDRESS: '',
                COIN_CONTRACT_ADDRESS: '',
                MARKET_CONTRACT_ADDRESS: '',
                FACTORY_CONTRACT_ADDRESS: '',
                ROUTER_CONTRACT_ADDRESS: '',
                PAIR_CONTRACT_ADDRESS: '',
                TOKENA_CONTRACT_ADDRESS: '',
                TOKENB_CONTRACT_ADDRESS: '',
                TOKENC_CONTRACT_ADDRESS: ''
            }, state.isLoading = false;
            state.error = null;
        }
    }
});
const selectIsNetworkReady = (state)=>{
    return !state.network.isLoading && state.network.chainId !== null && !state.network.error;
};
const { setChainId, setContractAddress, setNetworkLoading, setNetworkError, resetNetwork } = networkSlice.actions;
const __TURBOPACK__default__export__ = networkSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/contexts/NetworkContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/contexts/NetworkContext.tsx
__turbopack_context__.s([
    "NetworkProvider",
    ()=>NetworkProvider,
    "useNetwork",
    ()=>useNetwork
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/ethers.js [app-client] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
// 导入 networkSlice 的 action
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/features/network/networkSlice.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// 创建 Context
const NetworkContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useNetwork = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(NetworkContext);
    if (!context) {
        throw new Error('useNetwork must be used within a NetworkProvider');
    }
    return context;
};
_s(useNetwork, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const NetworkProvider = (param)=>{
    let { children } = param;
    _s1();
    // 本地状态（与 Redux 状态同步）
    const [localChainId, setLocalChainId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [localIsLoading, setLocalIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [localError, setLocalError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Redux dispatch
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])();
    // 检查 MetaMask 是否存在
    const hasEthereum = ()=>"object" !== 'undefined' && !!window.ethereum;
    // 初始化网络状态（获取当前链 ID）
    const initNetwork = async ()=>{
        if (!hasEthereum()) {
            const error = '未检测到 MetaMask 或兼容钱包';
            setLocalError(error);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNetworkError"])(error)); // 同步到 Redux
            return;
        }
        try {
            setLocalIsLoading(true);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNetworkLoading"])(true)); // 同步到 Redux
            const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
            const network = await provider.getNetwork();
            const chainId = Number(network.chainId);
            // 更新本地状态
            setLocalChainId(chainId);
            setLocalIsLoading(false);
            setLocalError(null);
            // 同步到 Redux
            console.log('初始化网络，链ID：', chainId);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setChainId"])(chainId));
        } catch (error) {
            const errMsg = "初始化网络失败：".concat(error.message);
            setLocalError(errMsg);
            setLocalIsLoading(false);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNetworkError"])(errMsg)); // 同步错误到 Redux
        }
    };
    // 切换链（如从 Ethereum 切换到 Polygon）
    const switchChain = async (targetChainId)=>{
        if (!hasEthereum()) {
            setLocalError('未检测到钱包');
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNetworkError"])('未检测到钱包'));
            return false;
        }
        try {
            setLocalIsLoading(true);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNetworkLoading"])(true));
            // 调用 MetaMask 的 wallet_switchEthereumChain 方法切换链
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [
                    {
                        chainId: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].toBeHex(targetChainId)
                    }
                ]
            });
            // 切换成功后，会触发 chainChanged 事件，由下方监听器处理状态更新
            return true;
        } catch (error) {
            const errMsg = "切换链失败：".concat(error.message);
            setLocalError(errMsg);
            setLocalIsLoading(false);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNetworkError"])(errMsg));
            return false;
        }
    };
    // 监听链切换事件（MetaMask 中手动切换链时触发）
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NetworkProvider.useEffect": ()=>{
            if (!hasEthereum()) return;
            // 链切换回调
            const handleChainChanged = {
                "NetworkProvider.useEffect.handleChainChanged": async (hexChainId)=>{
                    const chainId = parseInt(hexChainId, 16); // 16 进制转 10 进制
                    console.log("网络发生变化，新网络chainId".concat(chainId));
                    // 更新本地状态
                    setLocalChainId(chainId);
                    setLocalIsLoading(false);
                    setLocalError(null);
                    // 同步到 Redux
                    dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setChainId"])(chainId));
                }
            }["NetworkProvider.useEffect.handleChainChanged"];
            // 监听 MetaMask 的 chainChanged 事件
            window.ethereum.on('chainChanged', handleChainChanged);
            // 初始化网络状态
            initNetwork();
            // 组件卸载时移除监听
            return ({
                "NetworkProvider.useEffect": ()=>{
                    window.ethereum.removeListener('chainChanged', handleChainChanged);
                }
            })["NetworkProvider.useEffect"];
        }
    }["NetworkProvider.useEffect"], [
        dispatch
    ]); // 依赖 dispatch 确保同步到 Redux
    // 合并 Context 状态（包含方法）
    const contextValue = {
        chainId: localChainId,
        isLoading: localIsLoading,
        error: localError,
        switchChain
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NetworkContext.Provider, {
        value: contextValue,
        children: children
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/contexts/NetworkContext.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(NetworkProvider, "/yuoIgSpeNv9T9TMdgJnscJMNXc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"]
    ];
});
_c = NetworkProvider;
var _c;
__turbopack_context__.k.register(_c, "NetworkProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/store/features/wallet/walletSlice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/store/features/wallet/walletSlice.ts（修正版）
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "resetWallet",
    ()=>resetWallet,
    "setWalletInfo",
    ()=>setWalletInfo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    address: '',
    isConnected: false
};
const walletSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'wallet',
    initialState,
    reducers: {
        setWalletInfo: (state, action)=>{
            state.address = action.payload.address;
            state.isConnected = action.payload.isConnected;
        // 不再存储 signer
        },
        resetWallet: (state)=>{
            state.address = '';
            state.isConnected = false;
        }
    }
});
const { setWalletInfo, resetWallet } = walletSlice.actions;
const __TURBOPACK__default__export__ = walletSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/contexts/WalletContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/contexts/WalletContext.tsx
__turbopack_context__.s([
    "WalletProvider",
    ()=>WalletProvider,
    "useWallet",
    ()=>useWallet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/ethers.js [app-client] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)"); // 用于同步到 Redux
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$wallet$2f$walletSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/features/wallet/walletSlice.ts [app-client] (ecmascript)"); // Redux Action
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/NetworkContext.tsx [app-client] (ecmascript)"); // 获取 chainId
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const WalletContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useWallet = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(WalletContext);
    if (!context) throw new Error('useWallet must be used in WalletProvider');
    return context;
};
_s(useWallet, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const WalletProvider = (param)=>{
    let { children } = param;
    _s1();
    const [address, setAddress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [signer, setSigner] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])(); // 用于同步到 Redux
    const { chainId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNetwork"])();
    // 检测 MetaMask 是否安装
    const isMetaMaskInstalled = ()=>{
        return "object" !== 'undefined' && !!window.ethereum && window.ethereum.isMetaMask;
    };
    // 初始化：检测 MetaMask 已连接状态
    const initMetaMask = async ()=>{
        setIsLoading(true);
        try {
            if (!isMetaMaskInstalled()) {
                console.log('MetaMask 未安装');
                resetWalletState();
                return;
            }
            // 1. 检测已授权的账户（MetaMask 已连接过）
            const accounts = await window.ethereum.request({
                method: 'eth_accounts'
            });
            if (accounts.length === 0) {
                // 未授权任何账户（未连接）
                resetWalletState();
                return;
            }
            // 2. 已连接：获取 signer 和地址
            const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const address = await signer.getAddress();
            // 更新本地状态
            setAddress(address);
            setSigner(signer);
            // 3. 同步到 Redux（关键：让 Redux 存储钱包信息）
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$wallet$2f$walletSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWalletInfo"])({
                address,
                isConnected: true
            }));
        } catch (error) {
            console.error('MetaMask 初始化失败:', error);
            resetWalletState();
        } finally{
            setIsLoading(false);
        }
    };
    // 重置钱包状态
    const resetWalletState = ()=>{
        setAddress(null);
        setSigner(null);
        dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$wallet$2f$walletSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWalletInfo"])({
            address: '',
            isConnected: false
        })); // 同步到 Redux
    };
    // 手动连接 MetaMask
    const connect = async ()=>{
        if (!isMetaMaskInstalled()) {
            alert('请安装 MetaMask');
            return;
        }
        setIsLoading(true);
        try {
            // 触发 MetaMask 授权弹窗
            await window.ethereum.request({
                method: 'eth_requestAccounts'
            });
            // 授权后重新初始化状态
            await initMetaMask();
        } catch (error) {
            console.error('连接失败:', error);
        } finally{
            setIsLoading(false);
        }
    };
    // 断开连接（MetaMask 无主动断开方法，仅重置状态）
    const disconnect = async ()=>{
        resetWalletState();
    };
    // 监听账户变化（用户切换 MetaMask 账户）
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": ()=>{
            console.log('检测到chainId变化');
            if (!isMetaMaskInstalled()) return;
            const handleAccountsChanged = {
                "WalletProvider.useEffect.handleAccountsChanged": (accounts)=>{
                    if (accounts.length === 0) {
                        console.log('账户被断开');
                        // 账户被断开
                        resetWalletState();
                    } else {
                        // 账户切换，重新初始化
                        console.log('账户切换，重新初始化');
                        initMetaMask();
                    }
                }
            }["WalletProvider.useEffect.handleAccountsChanged"];
            // 监听 MetaMask 账户变化事件
            window.ethereum.on('accountsChanged', handleAccountsChanged);
            // 组件挂载时初始化检测
            initMetaMask();
            // 组件卸载时移除监听
            return ({
                "WalletProvider.useEffect": ()=>{
                    window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
                }
            })["WalletProvider.useEffect"];
        }
    }["WalletProvider.useEffect"], [
        dispatch,
        chainId
    ]); // 依赖 dispatch 确保同步到 Redux
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WalletContext.Provider, {
        value: {
            isConnected: !!address,
            address,
            signer,
            isLoading,
            connect,
            disconnect
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/contexts/WalletContext.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(WalletProvider, "1EqA9sYAwq2kG8eYIVZpyunMCpw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNetwork"]
    ];
});
_c = WalletProvider;
var _c;
__turbopack_context__.k.register(_c, "WalletProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenA__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "TokenA__factory",
    ()=>TokenA__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "initialOwner",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "initialTokenSupply",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientAllowance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "balance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientBalance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSpender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Burn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Mint",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "burnToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "decimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "mintToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x60806040523461040d57610d656040813803918261001c81610411565b93849283398101031261040d5780516001600160a01b038116919082900361040d576020015161004c6040610411565b916006835265546f6b656e4160d01b602084015261006a6040610411565b6002815261544160f01b602082015283519092906001600160401b03811161031e57600354600181811c91168015610403575b602082101461030057601f81116103a0575b50602094601f821160011461033d579481929394955f92610332575b50508160011b915f199060031b1c1916176003555b82516001600160401b03811161031e57600454600181811c91168015610314575b602082101461030057601f811161029d575b506020601f821160011461023a57819293945f9261022f575b50508160011b915f199060031b1c1916176004555b811561021c57600580546001600160a01b03198116841790915582906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3670de0b6b3a7640000810290808204670de0b6b3a7640000149015171561020857600254908082018092116102085760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a360405161092e90816104378239f35b634e487b7160e01b5f52601160045260245ffd5b631e4fbdf760e01b5f525f60045260245ffd5b015190505f8061012c565b601f1982169060045f52805f20915f5b8181106102855750958360019596971061026d575b505050811b01600455610141565b01515f1960f88460031b161c191690555f808061025f565b9192602060018192868b01518155019401920161024a565b60045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c810191602084106102f6575b601f0160051c01905b8181106102eb5750610113565b5f81556001016102de565b90915081906102d5565b634e487b7160e01b5f52602260045260245ffd5b90607f1690610101565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100cb565b601f1982169560035f52805f20915f5b88811061038857508360019596979810610370575b505050811b016003556100e0565b01515f1960f88460031b161c191690555f8080610362565b9192602060018192868501518155019401920161034d565b60035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c810191602084106103f9575b601f0160051c01905b8181106103ee57506100af565b5f81556001016103e1565b90915081906103d8565b90607f169061009d565b5f80fd5b6040519190601f01601f191682016001600160401b0381118382101761031e5760405256fe6080806040526004361015610012575f80fd5b5f3560e01c90816306fdde031461070257508063095ea7b31461068057806318160ddd1461066357806323b872dd14610584578063313ce5671461056957806370a0823114610532578063715018a6146104d757806379c65068146103f35780638da5cb5b146103cb57806395d89b41146102b0578063a9059cbb1461027f578063d1df306c14610190578063dd62ed3e146101405763f2fde38b146100b6575f80fd5b3461013c57602036600319011261013c576100cf6107fb565b6100d76108d1565b6001600160a01b0316801561012957600580546001600160a01b0319811683179091556001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3005b631e4fbdf760e01b5f525f60045260245ffd5b5f80fd5b3461013c57604036600319011261013c576101596107fb565b610161610811565b6001600160a01b039182165f908152600160209081526040808320949093168252928352819020549051908152f35b3461013c57604036600319011261013c576101a96107fb565b6024356101b46108d1565b6101c6670de0b6b3a764000082610827565b916001600160a01b0316801561026c57805f525f60205260405f2054838110610252576020845f94957fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef938587528684520360408620558060025403600255604051908152a37fb90306ad06b2a6ff86ddc9327db583062895ef6540e62dc50add009db5b356eb5f80a2005b915063391434e360e21b5f5260045260245260445260645ffd5b634b637e8f60e11b5f525f60045260245ffd5b3461013c57604036600319011261013c576102a561029b6107fb565b602435903361083a565b602060405160018152f35b3461013c575f36600319011261013c576040515f6004548060011c906001811680156103c1575b6020831081146103ad57828552908115610391575060011461033c575b50819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b0390f35b634e487b7160e01b5f52604160045260245ffd5b905060045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b5f905b82821061037b575060209150820101826102f4565b6001816020925483858801015201910190610366565b90506020925060ff191682840152151560051b820101826102f4565b634e487b7160e01b5f52602260045260245ffd5b91607f16916102d7565b3461013c575f36600319011261013c576005546040516001600160a01b039091168152602090f35b3461013c57604036600319011261013c5761040c6107fb565b602435906104186108d1565b61042a670de0b6b3a764000083610827565b6001600160a01b039091169081156104c457600254908082018092116104b05760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a37f07883703ed0e86588a40d76551c92f8a4b329e3bf19765e0e6749473c1a846655f80a2005b634e487b7160e01b5f52601160045260245ffd5b63ec442f0560e01b5f525f60045260245ffd5b3461013c575f36600319011261013c576104ef6108d1565b600580546001600160a01b031981169091555f906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e08280a3005b3461013c57602036600319011261013c576001600160a01b036105536107fb565b165f525f602052602060405f2054604051908152f35b3461013c575f36600319011261013c57602060405160128152f35b3461013c57606036600319011261013c5761059d6107fb565b6105a5610811565b6001600160a01b0382165f818152600160209081526040808320338452909152902054909260443592915f1981106105e3575b506102a5935061083a565b838110610648578415610635573315610622576102a5945f52600160205260405f2060018060a01b0333165f526020528360405f2091039055846105d8565b634a1406b160e11b5f525f60045260245ffd5b63e602df0560e01b5f525f60045260245ffd5b8390637dc7a0d960e11b5f523360045260245260445260645ffd5b3461013c575f36600319011261013c576020600254604051908152f35b3461013c57604036600319011261013c576106996107fb565b602435903315610635576001600160a01b031690811561062257335f52600160205260405f20825f526020528060405f20556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b3461013c575f36600319011261013c575f6003548060011c906001811680156107c7575b6020831081146103ad5782855290811561039157506001146107725750819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b905060035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b5f905b8282106107b1575060209150820101826102f4565b600181602092548385880101520191019061079c565b91607f1691610726565b602060409281835280519182918282860152018484015e5f828201840152601f01601f1916010190565b600435906001600160a01b038216820361013c57565b602435906001600160a01b038216820361013c57565b818102929181159184041417156104b057565b6001600160a01b031690811561026c576001600160a01b03169182156104c457815f525f60205260405f20548181106108b857817fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92602092855f525f84520360405f2055845f525f825260405f20818154019055604051908152a3565b8263391434e360e21b5f5260045260245260445260645ffd5b6005546001600160a01b031633036108e557565b63118cdaa760e01b5f523360045260245ffdfea26469706673582212207e0dea4ccec116882202f1cc6fdb937b90d24884111b5fec9b59d7a3c6090a9464736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class TokenA__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(initialOwner, initialTokenSupply, overrides) {
        return super.getDeployTransaction(initialOwner, initialTokenSupply, overrides || {});
    }
    deploy(initialOwner, initialTokenSupply, overrides) {
        return super.deploy(initialOwner, initialTokenSupply, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TokenA__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TokenA__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenB__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "TokenB__factory",
    ()=>TokenB__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "initialOwner",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "initialTokenSupply",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientAllowance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "balance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientBalance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSpender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Burn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Mint",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "burnToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "decimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "mintToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x60806040523461040d57610d656040813803918261001c81610411565b93849283398101031261040d5780516001600160a01b038116919082900361040d576020015161004c6040610411565b9160068352652a37b5b2b72160d11b602084015261006a6040610411565b60028152612a2160f11b602082015283519092906001600160401b03811161031e57600354600181811c91168015610403575b602082101461030057601f81116103a0575b50602094601f821160011461033d579481929394955f92610332575b50508160011b915f199060031b1c1916176003555b82516001600160401b03811161031e57600454600181811c91168015610314575b602082101461030057601f811161029d575b506020601f821160011461023a57819293945f9261022f575b50508160011b915f199060031b1c1916176004555b811561021c57600580546001600160a01b03198116841790915582906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3670de0b6b3a7640000810290808204670de0b6b3a7640000149015171561020857600254908082018092116102085760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a360405161092e90816104378239f35b634e487b7160e01b5f52601160045260245ffd5b631e4fbdf760e01b5f525f60045260245ffd5b015190505f8061012c565b601f1982169060045f52805f20915f5b8181106102855750958360019596971061026d575b505050811b01600455610141565b01515f1960f88460031b161c191690555f808061025f565b9192602060018192868b01518155019401920161024a565b60045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c810191602084106102f6575b601f0160051c01905b8181106102eb5750610113565b5f81556001016102de565b90915081906102d5565b634e487b7160e01b5f52602260045260245ffd5b90607f1690610101565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100cb565b601f1982169560035f52805f20915f5b88811061038857508360019596979810610370575b505050811b016003556100e0565b01515f1960f88460031b161c191690555f8080610362565b9192602060018192868501518155019401920161034d565b60035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c810191602084106103f9575b601f0160051c01905b8181106103ee57506100af565b5f81556001016103e1565b90915081906103d8565b90607f169061009d565b5f80fd5b6040519190601f01601f191682016001600160401b0381118382101761031e5760405256fe6080806040526004361015610012575f80fd5b5f3560e01c90816306fdde031461070257508063095ea7b31461068057806318160ddd1461066357806323b872dd14610584578063313ce5671461056957806370a0823114610532578063715018a6146104d757806379c65068146103f35780638da5cb5b146103cb57806395d89b41146102b0578063a9059cbb1461027f578063d1df306c14610190578063dd62ed3e146101405763f2fde38b146100b6575f80fd5b3461013c57602036600319011261013c576100cf6107fb565b6100d76108d1565b6001600160a01b0316801561012957600580546001600160a01b0319811683179091556001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3005b631e4fbdf760e01b5f525f60045260245ffd5b5f80fd5b3461013c57604036600319011261013c576101596107fb565b610161610811565b6001600160a01b039182165f908152600160209081526040808320949093168252928352819020549051908152f35b3461013c57604036600319011261013c576101a96107fb565b6024356101b46108d1565b6101c6670de0b6b3a764000082610827565b916001600160a01b0316801561026c57805f525f60205260405f2054838110610252576020845f94957fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef938587528684520360408620558060025403600255604051908152a37fb90306ad06b2a6ff86ddc9327db583062895ef6540e62dc50add009db5b356eb5f80a2005b915063391434e360e21b5f5260045260245260445260645ffd5b634b637e8f60e11b5f525f60045260245ffd5b3461013c57604036600319011261013c576102a561029b6107fb565b602435903361083a565b602060405160018152f35b3461013c575f36600319011261013c576040515f6004548060011c906001811680156103c1575b6020831081146103ad57828552908115610391575060011461033c575b50819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b0390f35b634e487b7160e01b5f52604160045260245ffd5b905060045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b5f905b82821061037b575060209150820101826102f4565b6001816020925483858801015201910190610366565b90506020925060ff191682840152151560051b820101826102f4565b634e487b7160e01b5f52602260045260245ffd5b91607f16916102d7565b3461013c575f36600319011261013c576005546040516001600160a01b039091168152602090f35b3461013c57604036600319011261013c5761040c6107fb565b602435906104186108d1565b61042a670de0b6b3a764000083610827565b6001600160a01b039091169081156104c457600254908082018092116104b05760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a37f07883703ed0e86588a40d76551c92f8a4b329e3bf19765e0e6749473c1a846655f80a2005b634e487b7160e01b5f52601160045260245ffd5b63ec442f0560e01b5f525f60045260245ffd5b3461013c575f36600319011261013c576104ef6108d1565b600580546001600160a01b031981169091555f906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e08280a3005b3461013c57602036600319011261013c576001600160a01b036105536107fb565b165f525f602052602060405f2054604051908152f35b3461013c575f36600319011261013c57602060405160128152f35b3461013c57606036600319011261013c5761059d6107fb565b6105a5610811565b6001600160a01b0382165f818152600160209081526040808320338452909152902054909260443592915f1981106105e3575b506102a5935061083a565b838110610648578415610635573315610622576102a5945f52600160205260405f2060018060a01b0333165f526020528360405f2091039055846105d8565b634a1406b160e11b5f525f60045260245ffd5b63e602df0560e01b5f525f60045260245ffd5b8390637dc7a0d960e11b5f523360045260245260445260645ffd5b3461013c575f36600319011261013c576020600254604051908152f35b3461013c57604036600319011261013c576106996107fb565b602435903315610635576001600160a01b031690811561062257335f52600160205260405f20825f526020528060405f20556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b3461013c575f36600319011261013c575f6003548060011c906001811680156107c7575b6020831081146103ad5782855290811561039157506001146107725750819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b905060035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b5f905b8282106107b1575060209150820101826102f4565b600181602092548385880101520191019061079c565b91607f1691610726565b602060409281835280519182918282860152018484015e5f828201840152601f01601f1916010190565b600435906001600160a01b038216820361013c57565b602435906001600160a01b038216820361013c57565b818102929181159184041417156104b057565b6001600160a01b031690811561026c576001600160a01b03169182156104c457815f525f60205260405f20548181106108b857817fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92602092855f525f84520360405f2055845f525f825260405f20818154019055604051908152a3565b8263391434e360e21b5f5260045260245260445260645ffd5b6005546001600160a01b031633036108e557565b63118cdaa760e01b5f523360045260245ffdfea264697066735822122090730bc0683885c2ee960ff44748601231d1070c29fe962ae9f061db434a8d0064736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class TokenB__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(initialOwner, initialTokenSupply, overrides) {
        return super.getDeployTransaction(initialOwner, initialTokenSupply, overrides || {});
    }
    deploy(initialOwner, initialTokenSupply, overrides) {
        return super.deploy(initialOwner, initialTokenSupply, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TokenB__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TokenB__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenC__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "TokenC__factory",
    ()=>TokenC__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "initialOwner",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "initialTokenSupply",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientAllowance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "balance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientBalance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSpender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Burn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Mint",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "burnToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "decimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "mintToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x60806040523461040d57610d656040813803918261001c81610411565b93849283398101031261040d5780516001600160a01b038116919082900361040d576020015161004c6040610411565b916006835265546f6b656e4360d01b602084015261006a6040610411565b6002815261544360f01b602082015283519092906001600160401b03811161031e57600354600181811c91168015610403575b602082101461030057601f81116103a0575b50602094601f821160011461033d579481929394955f92610332575b50508160011b915f199060031b1c1916176003555b82516001600160401b03811161031e57600454600181811c91168015610314575b602082101461030057601f811161029d575b506020601f821160011461023a57819293945f9261022f575b50508160011b915f199060031b1c1916176004555b811561021c57600580546001600160a01b03198116841790915582906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3670de0b6b3a7640000810290808204670de0b6b3a7640000149015171561020857600254908082018092116102085760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a360405161092e90816104378239f35b634e487b7160e01b5f52601160045260245ffd5b631e4fbdf760e01b5f525f60045260245ffd5b015190505f8061012c565b601f1982169060045f52805f20915f5b8181106102855750958360019596971061026d575b505050811b01600455610141565b01515f1960f88460031b161c191690555f808061025f565b9192602060018192868b01518155019401920161024a565b60045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c810191602084106102f6575b601f0160051c01905b8181106102eb5750610113565b5f81556001016102de565b90915081906102d5565b634e487b7160e01b5f52602260045260245ffd5b90607f1690610101565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100cb565b601f1982169560035f52805f20915f5b88811061038857508360019596979810610370575b505050811b016003556100e0565b01515f1960f88460031b161c191690555f8080610362565b9192602060018192868501518155019401920161034d565b60035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c810191602084106103f9575b601f0160051c01905b8181106103ee57506100af565b5f81556001016103e1565b90915081906103d8565b90607f169061009d565b5f80fd5b6040519190601f01601f191682016001600160401b0381118382101761031e5760405256fe6080806040526004361015610012575f80fd5b5f3560e01c90816306fdde031461070257508063095ea7b31461068057806318160ddd1461066357806323b872dd14610584578063313ce5671461056957806370a0823114610532578063715018a6146104d757806379c65068146103f35780638da5cb5b146103cb57806395d89b41146102b0578063a9059cbb1461027f578063d1df306c14610190578063dd62ed3e146101405763f2fde38b146100b6575f80fd5b3461013c57602036600319011261013c576100cf6107fb565b6100d76108d1565b6001600160a01b0316801561012957600580546001600160a01b0319811683179091556001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3005b631e4fbdf760e01b5f525f60045260245ffd5b5f80fd5b3461013c57604036600319011261013c576101596107fb565b610161610811565b6001600160a01b039182165f908152600160209081526040808320949093168252928352819020549051908152f35b3461013c57604036600319011261013c576101a96107fb565b6024356101b46108d1565b6101c6670de0b6b3a764000082610827565b916001600160a01b0316801561026c57805f525f60205260405f2054838110610252576020845f94957fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef938587528684520360408620558060025403600255604051908152a37fb90306ad06b2a6ff86ddc9327db583062895ef6540e62dc50add009db5b356eb5f80a2005b915063391434e360e21b5f5260045260245260445260645ffd5b634b637e8f60e11b5f525f60045260245ffd5b3461013c57604036600319011261013c576102a561029b6107fb565b602435903361083a565b602060405160018152f35b3461013c575f36600319011261013c576040515f6004548060011c906001811680156103c1575b6020831081146103ad57828552908115610391575060011461033c575b50819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b0390f35b634e487b7160e01b5f52604160045260245ffd5b905060045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b5f905b82821061037b575060209150820101826102f4565b6001816020925483858801015201910190610366565b90506020925060ff191682840152151560051b820101826102f4565b634e487b7160e01b5f52602260045260245ffd5b91607f16916102d7565b3461013c575f36600319011261013c576005546040516001600160a01b039091168152602090f35b3461013c57604036600319011261013c5761040c6107fb565b602435906104186108d1565b61042a670de0b6b3a764000083610827565b6001600160a01b039091169081156104c457600254908082018092116104b05760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a37f07883703ed0e86588a40d76551c92f8a4b329e3bf19765e0e6749473c1a846655f80a2005b634e487b7160e01b5f52601160045260245ffd5b63ec442f0560e01b5f525f60045260245ffd5b3461013c575f36600319011261013c576104ef6108d1565b600580546001600160a01b031981169091555f906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e08280a3005b3461013c57602036600319011261013c576001600160a01b036105536107fb565b165f525f602052602060405f2054604051908152f35b3461013c575f36600319011261013c57602060405160128152f35b3461013c57606036600319011261013c5761059d6107fb565b6105a5610811565b6001600160a01b0382165f818152600160209081526040808320338452909152902054909260443592915f1981106105e3575b506102a5935061083a565b838110610648578415610635573315610622576102a5945f52600160205260405f2060018060a01b0333165f526020528360405f2091039055846105d8565b634a1406b160e11b5f525f60045260245ffd5b63e602df0560e01b5f525f60045260245ffd5b8390637dc7a0d960e11b5f523360045260245260445260645ffd5b3461013c575f36600319011261013c576020600254604051908152f35b3461013c57604036600319011261013c576106996107fb565b602435903315610635576001600160a01b031690811561062257335f52600160205260405f20825f526020528060405f20556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b3461013c575f36600319011261013c575f6003548060011c906001811680156107c7575b6020831081146103ad5782855290811561039157506001146107725750819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b905060035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b5f905b8282106107b1575060209150820101826102f4565b600181602092548385880101520191019061079c565b91607f1691610726565b602060409281835280519182918282860152018484015e5f828201840152601f01601f1916010190565b600435906001600160a01b038216820361013c57565b602435906001600160a01b038216820361013c57565b818102929181159184041417156104b057565b6001600160a01b031690811561026c576001600160a01b03169182156104c457815f525f60205260405f20548181106108b857817fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92602092855f525f84520360405f2055845f525f825260405f20818154019055604051908152a3565b8263391434e360e21b5f5260045260245260445260645ffd5b6005546001600160a01b031633036108e557565b63118cdaa760e01b5f523360045260245ffdfea2646970667358221220ba9fcddc11e271a9fe6d6e5318b7b5eb1fecb07f872730f150c7e94f44fd175f64736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class TokenC__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(initialOwner, initialTokenSupply, overrides) {
        return super.getDeployTransaction(initialOwner, initialTokenSupply, overrides || {});
    }
    deploy(initialOwner, initialTokenSupply, overrides) {
        return super.deploy(initialOwner, initialTokenSupply, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TokenC__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TokenC__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenA_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenA__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenB_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenB__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenC_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenC__factory.ts [app-client] (ecmascript)");
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TokenA__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenA_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenA__factory"],
    "TokenB__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenB_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenB__factory"],
    "TokenC__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenC_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenC__factory"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenA_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenA__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenB_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenB__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenC_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenC__factory.ts [app-client] (ecmascript)");
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Factory__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "IUniswapV2Factory__factory",
    ()=>IUniswapV2Factory__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "tokenA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "tokenB",
                "type": "address"
            }
        ],
        "name": "createPair",
        "outputs": [
            {
                "internalType": "address",
                "name": "pair",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "tokenA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "tokenB",
                "type": "address"
            }
        ],
        "name": "getPair",
        "outputs": [
            {
                "internalType": "address",
                "name": "pair",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
class IUniswapV2Factory__factory {
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(IUniswapV2Factory__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Pair__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "IUniswapV2Pair__factory",
    ()=>IUniswapV2Pair__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            }
        ],
        "name": "burn",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "amount0",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amount1",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getReserves",
        "outputs": [
            {
                "internalType": "uint112",
                "name": "reserve0",
                "type": "uint112"
            },
            {
                "internalType": "uint112",
                "name": "reserve1",
                "type": "uint112"
            },
            {
                "internalType": "uint32",
                "name": "blockTimestampLast",
                "type": "uint32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            }
        ],
        "name": "mint",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amount0Out",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amount1Out",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "bytes",
                "name": "data",
                "type": "bytes"
            }
        ],
        "name": "swap",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "token0",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "token1",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
class IUniswapV2Pair__factory {
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(IUniswapV2Pair__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Router__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "IUniswapV2Router__factory",
    ()=>IUniswapV2Router__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "tokenA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "tokenB",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountAMin",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountBMin",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            }
        ],
        "name": "removeLiquidity",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "amountA",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountB",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amountIn",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountOutMin",
                "type": "uint256"
            },
            {
                "internalType": "address[]",
                "name": "path",
                "type": "address[]"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            }
        ],
        "name": "swapExactTokensForTokens",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "amounts",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
class IUniswapV2Router__factory {
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(IUniswapV2Router__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Pair__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Router__factory.ts [app-client] (ecmascript)");
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IUniswapV2Factory__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IUniswapV2Factory__factory"],
    "IUniswapV2Pair__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IUniswapV2Pair__factory"],
    "IUniswapV2Router__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IUniswapV2Router__factory"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Pair__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Router__factory.ts [app-client] (ecmascript)");
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/IUniswapV2Callee__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "IUniswapV2Callee__factory",
    ()=>IUniswapV2Callee__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount0",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amount1",
                "type": "uint256"
            },
            {
                "internalType": "bytes",
                "name": "data",
                "type": "bytes"
            }
        ],
        "name": "uniswapV2Call",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
class IUniswapV2Callee__factory {
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(IUniswapV2Callee__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/UniswapV2Pair__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "UniswapV2Pair__factory",
    ()=>UniswapV2Pair__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientAllowance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "balance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientBalance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSpender",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "token",
                "type": "address"
            }
        ],
        "name": "SafeERC20FailedOperation",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "balance0",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "balance1",
                "type": "uint256"
            }
        ],
        "name": "addLiquidityFinish",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "MINIMUM_LIQUIDITY",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            }
        ],
        "name": "burn",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "amount0",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amount1",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "decimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getReserves",
        "outputs": [
            {
                "internalType": "uint112",
                "name": "_reserve0",
                "type": "uint112"
            },
            {
                "internalType": "uint112",
                "name": "_reserve1",
                "type": "uint112"
            },
            {
                "internalType": "uint32",
                "name": "_blockTimestampLast",
                "type": "uint32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_token0",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "_token1",
                "type": "address"
            }
        ],
        "name": "initialize",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            }
        ],
        "name": "mint",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amount0Out",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amount1Out",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "bytes",
                "name": "data",
                "type": "bytes"
            }
        ],
        "name": "swap",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "token0",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "token1",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x60806040523461033a57604080519081016001600160401b0381118282101761024d576040908152600d82526c0556e6973776170205632204c5609c1b602083015280519081016001600160401b0381118282101761024d5760405260068152652aa72496ab1960d11b602082015281516001600160401b03811161024d57600354600181811c91168015610330575b602082101461022f57601f81116102cd575b50602092601f821160011461026c57928192935f92610261575b50508160011b915f199060031b1c1916176003555b80516001600160401b03811161024d57600454600181811c91168015610243575b602082101461022f57601f81116101cc575b50602091601f821160011461016c579181925f92610161575b50508160011b915f199060031b1c1916176004555b6001600555600780546001600160a01b0319908116909155600680549091169055604051611661908161033f8239f35b015190505f8061011c565b601f1982169260045f52805f20915f5b8581106101b45750836001951061019c575b505050811b01600455610131565b01515f1960f88460031b161c191690555f808061018e565b9192602060018192868501518155019401920161017c565b60045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c81019160208410610225575b601f0160051c01905b81811061021a5750610103565b5f815560010161020d565b9091508190610204565b634e487b7160e01b5f52602260045260245ffd5b90607f16906100f1565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100bb565b601f1982169360035f52805f20915f5b8681106102b5575083600195961061029d575b505050811b016003556100d0565b01515f1960f88460031b161c191690555f808061028f565b9192602060018192868501518155019401920161027c565b60035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c81019160208410610326575b601f0160051c01905b81811061031b57506100a1565b5f815560010161030e565b9091508190610305565b90607f169061008f565b5f80fdfe60806040526004361015610011575f80fd5b5f5f3560e01c8063022c0d9f14610dc457806306fdde0314610d075780630902f1ac14610ca9578063095ea7b314610bfe5780630dfe168114610bd557806318160ddd14610bb757806323b872dd14610ad5578063313ce56714610ab9578063485cc95514610a015780636a627842146105b457806370a082311461057b57806389afcb44146102ab57806395d89b41146101a2578063a9059cbb14610170578063ba9a7a5614610153578063d21220a71461012a5763dd62ed3e146100d5575f80fd5b346101275760403660031901126101275760406100f06112bf565b916100f96112d5565b9260018060a01b031681526001602052209060018060a01b03165f52602052602060405f2054604051908152f35b80fd5b50346101275780600319360112610127576007546040516001600160a01b039091168152602090f35b503461012757806003193601126101275760206040516103e88152f35b50346101275760403660031901126101275761019761018d6112bf565b6024359033611585565b602060405160018152f35b50346101275780600319360112610127576040519080600454908160011c916001811680156102a1575b60208410811461028d578386529081156102665750600114610209575b610205846101f981860382611361565b604051918291826112eb565b0390f35b600481527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b939250905b80821061024c575090915081016020016101f9826101e9565b919260018160209254838588010152019101909291610233565b60ff191660208087019190915292151560051b850190920192506101f991508390506101e9565b634e487b7160e01b83526022600452602483fd5b92607f16926101cc565b5034610127576020366003190112610127576102c56112bf565b6102cd6113e9565b6006546007546040516370a0823160e01b8152306004820152936001600160a01b039283169392909116602085602481875afa9485156104c5578295610547575b506040516370a0823160e01b815230600482015293602085602481855afa94851561053c578395610508575b503083526008602052610371610355604085205497886113b8565b61036c61036560095480936113cb565b97896113b8565b6113cb565b93851515806104ff575b61038490611315565b30156104eb5730845260086020526040842054968088106104d0578560209392826103db9360249b308a526008885203604089205587805260088652604088209081540190556103d5898286611409565b85611409565b6040516370a0823160e01b815230600482015296879182905afa9485156104c5578295610490575b506020602491604051928380926370a0823160e01b82523060048301525afa918215610484579161044d575b5061043c90604094611497565b600160055582519182526020820152f35b90506020813d60201161047c575b8161046860209383611361565b810103126104785751604061042f565b5f80fd5b3d915061045b565b604051903d90823e3d90fd5b9094506020813d6020116104bd575b816104ac60209383611361565b810103126104785751936020610403565b3d915061049f565b6040513d84823e3d90fd5b63391434e360e21b8552306004526024889052604452606484fd5b634b637e8f60e11b84526004849052602484fd5b5084151561037b565b9094506020813d602011610534575b8161052460209383611361565b810103126104785751935f61033a565b3d9150610517565b6040513d85823e3d90fd5b9094506020813d602011610573575b8161056360209383611361565b810103126104785751935f61030e565b3d9150610556565b5034610127576020366003190112610127576020906040906001600160a01b036105a36112bf565b168152600883522054604051908152f35b5034610127576020366003190112610127576024906105d16112bf565b906105f7600a546001600160701b038116916001600160701b038260701c169160e01c90565b506006546040516370a0823160e01b815230600482015295929491939260209187919082906001600160a01b03165afa9384156104c55782946109cc575b6007546040516370a0823160e01b81523060048201529650602090879060249082906001600160a01b03165afa95861561053c578396610991575b506001600160701b0316926001600160701b0361068d8587611397565b91166106998188611397565b928587101580610987575b1561094b578215801590610942575b15610906576001600160a01b03169485156108cc576009548061084f57505050906106dd916113b8565b8160038211156108415750808060011c6001810180911161082d57905b82821061080e5750505b6103e71981019081116107fa57926009546103e881018091116107e6576009558180526008602052604082206103e881540190555b83156107a85760209460406060937f58cf31e65cab5b89ba2a5f95c077120ce8315c55909038de267dccb629336342956107758860095461161e565b6009558152600888522085815401905561078f8183611497565b60405191858352868301526040820152a1604051908152f35b60405162461bcd60e51b8152602060048201526016602482015275496e73756666696369656e74206c697175696469747960501b6044820152606490fd5b634e487b7160e01b83526011600452602483fd5b634e487b7160e01b82526011600452602482fd5b9091506108248261081f81846113cb565b61161e565b60011c906106fa565b634e487b7160e01b84526011600452602484fd5b901561070457506001610704565b811515806108c3575b1561088e5761087161036c9261036c83610877976113b8565b946113b8565b8082101561088757505b92610739565b9050610881565b60405162461bcd60e51b815260206004820152600d60248201526c5a65726f20726573657276657360981b6044820152606490fd5b50821515610858565b60405162461bcd60e51b8152602060048201526012602482015271496e76616c696420746f206164647265737360701b6044820152606490fd5b60405162461bcd60e51b8152602060048201526014602482015273616464656420616d6f756e74206973207a65726f60601b6044820152606490fd5b508315156106b3565b60405162461bcd60e51b8152602060048201526014602482015273496e73756666696369656e742062616c616e636560601b6044820152606490fd5b50818810156106a4565b9095506020813d6020116109c4575b816109ad60209383611361565b810103126104785751946001600160701b03610670565b3d91506109a0565b93506020853d6020116109f9575b816109e760209383611361565b81010312610478576024945193610635565b3d91506109da565b503461012757604036600319011261012757610a1b6112bf565b610a236112d5565b60065490916001600160a01b0382161580610aa6575b15610a6b576001600160a01b03199182166001600160a01b039182161760065560078054909216921691909117905580f35b60405162461bcd60e51b8152602060048201526013602482015272105b1c9958591e481a5b9a5d1a585b1a5e9959606a1b6044820152606490fd5b506007546001600160a01b031615610a39565b5034610127578060031936011261012757602060405160128152f35b503461012757606036600319011261012757610aef6112bf565b610af76112d5565b6001600160a01b038216808452600160209081526040808620335f908152925290205460443593915f198210610b34575b50506101979350611585565b848210610b9c578015610b88573315610b745785604091610197975260016020522060018060a01b0333165f526020528360405f20910390555f80610b28565b634a1406b160e11b86526004869052602486fd5b63e602df0560e01b86526004869052602486fd5b6064868684637dc7a0d960e11b835233600452602452604452fd5b50346101275780600319360112610127576020600954604051908152f35b50346101275780600319360112610127576006546040516001600160a01b039091168152602090f35b503461012757604036600319011261012757610c186112bf565b602435903315610c95576001600160a01b0316918215610c8157604090338152600160205220825f526020528060405f20556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b634a1406b160e11b81526004819052602490fd5b63e602df0560e01b83526004839052602483fd5b503461012757806003193601126101275760606001600160701b0363ffffffff610cee600a546001600160701b038116916001600160701b038260701c169160e01c90565b9193908160405195168552166020840152166040820152f35b50346101275780600319360112610127576040519080600354908160011c91600181168015610dba575b60208410811461028d578386529081156102665750600114610d5d57610205846101f981860382611361565b600381527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b939250905b808210610da0575090915081016020016101f9826101e9565b919260018160209254838588010152019101909291610d87565b92607f1692610d31565b503461047857608036600319011261047857604435906001600160a01b038216600435602435828503610478576064359167ffffffffffffffff831161047857366023840112156104785782600401359067ffffffffffffffff8211610478573660248386010111610478576001600160701b0391610e416113e9565b811595861580976112b6575b610e5690611315565b610e7b600a546001600160701b038116916001600160701b038260701c169160e01c90565b5094169586841115806112a3575b15611266576006546007546001600160a01b039182169b911698838c14158061125c575b1561122a5761121a575b8680611209575b505082611175575b50505060206024959697604051968780926370a0823160e01b82523060048301525afa948515611135578795611140575b50602060249596604051968780926370a0823160e01b82523060048301525afa948515611135578795611101575b50610f308185611397565b8611156110f157610f52610f4c6001600160701b039286611397565b87611397565b915b1691610f608184611397565b8511156110e957610f74610f7a9184611397565b85611397565b905b80158015816110e0575b1561109b576103e88702908782046103e81488151715611087576003830292830460031417156110735790610fba91611397565b906103e885028581046103e81486151715611073576003820291808304600314901517156110735791610ff4610ffa926110009594611397565b906113b8565b926113b8565b90620f4240820291808304620f4240149015171561105f571061102e5761102691611497565b600160055580f35b60405162461bcd60e51b8152602060048201526009602482015268496e76616c6964204b60b81b6044820152606490fd5b634e487b7160e01b85526011600452602485fd5b634e487b7160e01b88526011600452602488fd5b634e487b7160e01b89526011600452602489fd5b60405162461bcd60e51b815260206004820152601960248201527f496e73756666696369656e7420696e70757420616d6f756e74000000000000006044820152606490fd5b50821515610f86565b508590610f7c565b506001600160701b038691610f54565b9094506020813d60201161112d575b8161111d60209383611361565b810103126104785751935f610f25565b3d9150611110565b6040513d89823e3d90fd5b94506020853d60201161116d575b8161115b60209383611361565b81010312610478579351936020610ef7565b3d915061114e565b813b15610478575f916024918360a48987604051988997889687946304347a1760e21b86523360048701528d8387015260448601526080606486015282608486015201848401378181018301849052601f01601f191681010301925af180156111fe576111e4575b8080610ec6565b60249596505f6111f391611361565b60205f9695506111dd565b6040513d5f823e3d90fd5b611213918a611409565b5f86610ebe565b61122585828d611409565b610eb7565b60405162461bcd60e51b815260206004820152600a602482015269496e76616c696420746f60b01b6044820152606490fd5b5089841415610ead565b60405162461bcd60e51b8152602060048201526015602482015274496e73756666696369656e7420726573657276657360581b6044820152606490fd5b506001600160701b038516861115610e89565b50841515610e4d565b600435906001600160a01b038216820361047857565b602435906001600160a01b038216820361047857565b602060409281835280519182918282860152018484015e5f828201840152601f01601f1916010190565b1561131c57565b60405162461bcd60e51b815260206004820152601a60248201527f496e73756666696369656e74206f757470757420616d6f756e740000000000006044820152606490fd5b90601f8019910116810190811067ffffffffffffffff82111761138357604052565b634e487b7160e01b5f52604160045260245ffd5b919082039182116113a457565b634e487b7160e01b5f52601160045260245ffd5b818102929181159184041417156113a457565b81156113d5570490565b634e487b7160e01b5f52601260045260245ffd5b6002600554146113fa576002600555565b633ee5aeb560e01b5f5260045ffd5b60405163a9059cbb60e01b60208281019182526001600160a01b03909416602483015260448083019590955293815290925f91611447606482611361565b519082855af1156111fe575f513d61148e57506001600160a01b0381163b155b61146e5750565b635274afe760e01b5f9081526001600160a01b0391909116600452602490fd5b60011415611467565b906001600160701b0382111580611574575b1561154457600a5460e01c8063ffffffff42161190811561153b575b50156115025760701b6dffffffffffffffffffffffffffff60701b166001600160701b0391909116174260e01b6001600160e01b03191617600a55565b60405162461bcd60e51b81526020600482015260116024820152700496e76616c69642074696d657374616d7607c1b6044820152606490fd5b9050155f6114c5565b60405162461bcd60e51b81526020600482015260086024820152674f766572666c6f7760c01b6044820152606490fd5b506001600160701b038111156114a9565b6001600160a01b031690811561160b576001600160a01b03169081156115f857805f52600860205260405f2054908382106115dd579083915f5260086020520360405f20555f52600860205260405f20908154019055565b90915063391434e360e21b5f5260045260245260445260645ffd5b63ec442f0560e01b5f525f60045260245ffd5b634b637e8f60e11b5f525f60045260245ffd5b919082018092116113a45756fea2646970667358221220ca18c285a31dd1af58a8158eb02dc4dc930ac461b4a707e61f8a734e500d172d64736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class UniswapV2Pair__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(overrides) {
        return super.getDeployTransaction(overrides || {});
    }
    deploy(overrides) {
        return super.deploy(overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(UniswapV2Pair__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(UniswapV2Pair__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$IUniswapV2Callee_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/IUniswapV2Callee__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$UniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/UniswapV2Pair__factory.ts [app-client] (ecmascript)");
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IUniswapV2Callee__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$IUniswapV2Callee_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IUniswapV2Callee__factory"],
    "UniswapV2Pair__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$UniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniswapV2Pair__factory"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$IUniswapV2Callee_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/IUniswapV2Callee__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$UniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/UniswapV2Pair__factory.ts [app-client] (ecmascript)");
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Factory__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "UniswapV2Factory__factory",
    ()=>UniswapV2Factory__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "token0",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "token1",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "pair",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "PairCreated",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "allPairs",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "allPairsLength",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "tokenA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "tokenB",
                "type": "address"
            }
        ],
        "name": "createPair",
        "outputs": [
            {
                "internalType": "address",
                "name": "pair",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "getPair",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
const _bytecode = "0x60808060405234601557611f3d908161001a8239f35b5f80fdfe60806040526004361015610011575f80fd5b5f3560e01c80631e3dd18b14610054578063574f2ba31461004f578063c9c653961461004a5763e6a4390514610045575f80fd5b610366565b61010a565b6100c1565b346100b35760203660031901126100b3576004356001548110156100b35760015f527fb10e2d527612073b26eecdfd717e6a320cf44b4afac2b0732d9fcbe2b7fa0cf601546040516001600160a01b03909116815280602081015b0390f35b5f80fd5b5f9103126100b357565b346100b3575f3660031901126100b3576020600154604051908152f35b600435906001600160a01b03821682036100b357565b602435906001600160a01b03821682036100b357565b346100b35760403660031901126100b3576101236100de565b61012b6100f4565b906001600160a01b03808316908216610146818314156103b6565b101561036157905b6001600160a01b03821690610164821515610402565b6101be6101b86101ac61019f8461018a8860018060a01b03165f525f60205260405f2090565b9060018060a01b03165f5260205260405f2090565b546001600160a01b031690565b6001600160a01b031690565b1561044e565b6119a06101cd602082016104ce565b9080825260208201906105688239604051606086811b6bffffffffffffffffffffffff19908116602084019081529186901b16603483015260288252906102156048826104a7565b5190209151905ff56001600160a01b03811693909290843b156100b35760405163485cc95560e01b81526001600160a01b03828116600483015284166024820152945f908690604490829084905af194851561035c5761029f6102da9286926100af98610342575b506102be8361029f8861018a8560018060a01b03165f525f60205260405f2090565b80546001600160a01b0319166001600160a01b03909216919091179055565b6001600160a01b0386165f90815260208190526040902061018a565b6102e3836104e9565b600154604080516001600160a01b038681168252602082019390935293909116927f0d3648bd0f6ba80134a33ba9275ac585d9d315f0ad8355cddefde31afa28d0e99190a36040516001600160a01b0390911681529081906020820190565b806103505f610356936104a7565b806100b7565b5f61027d565b6104de565b61014e565b346100b35760403660031901126100b35760206103816100de565b6103896100f4565b6001600160a01b039182165f90815280845260408082209284168252602092909252205416604051908152f35b156103bd57565b60405162461bcd60e51b815260206004820152601e60248201527f556e697377617056323a204944454e544943414c5f41444452455353455300006044820152606490fd5b1561040957565b60405162461bcd60e51b815260206004820152601760248201527f556e697377617056323a205a45524f5f414444524553530000000000000000006044820152606490fd5b1561045557565b60405162461bcd60e51b8152602060048201526016602482015275556e697377617056323a20504149525f45584953545360501b6044820152606490fd5b634e487b7160e01b5f52604160045260245ffd5b90601f8019910116810190811067ffffffffffffffff8211176104c957604052565b610493565b906104dc60405192836104a7565b565b6040513d5f823e3d90fd5b600154680100000000000000008110156104c957600181016001556001548110156105535760015f527fb10e2d527612073b26eecdfd717e6a320cf44b4afac2b0732d9fcbe2b7fa0cf60180546001600160a01b0319166001600160a01b03909216919091179055565b634e487b7160e01b5f52603260045260245ffdfe60806040523461033a57604080519081016001600160401b0381118282101761024d576040908152600d82526c0556e6973776170205632204c5609c1b602083015280519081016001600160401b0381118282101761024d5760405260068152652aa72496ab1960d11b602082015281516001600160401b03811161024d57600354600181811c91168015610330575b602082101461022f57601f81116102cd575b50602092601f821160011461026c57928192935f92610261575b50508160011b915f199060031b1c1916176003555b80516001600160401b03811161024d57600454600181811c91168015610243575b602082101461022f57601f81116101cc575b50602091601f821160011461016c579181925f92610161575b50508160011b915f199060031b1c1916176004555b6001600555600780546001600160a01b0319908116909155600680549091169055604051611661908161033f8239f35b015190505f8061011c565b601f1982169260045f52805f20915f5b8581106101b45750836001951061019c575b505050811b01600455610131565b01515f1960f88460031b161c191690555f808061018e565b9192602060018192868501518155019401920161017c565b60045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c81019160208410610225575b601f0160051c01905b81811061021a5750610103565b5f815560010161020d565b9091508190610204565b634e487b7160e01b5f52602260045260245ffd5b90607f16906100f1565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100bb565b601f1982169360035f52805f20915f5b8681106102b5575083600195961061029d575b505050811b016003556100d0565b01515f1960f88460031b161c191690555f808061028f565b9192602060018192868501518155019401920161027c565b60035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c81019160208410610326575b601f0160051c01905b81811061031b57506100a1565b5f815560010161030e565b9091508190610305565b90607f169061008f565b5f80fdfe60806040526004361015610011575f80fd5b5f5f3560e01c8063022c0d9f14610dc457806306fdde0314610d075780630902f1ac14610ca9578063095ea7b314610bfe5780630dfe168114610bd557806318160ddd14610bb757806323b872dd14610ad5578063313ce56714610ab9578063485cc95514610a015780636a627842146105b457806370a082311461057b57806389afcb44146102ab57806395d89b41146101a2578063a9059cbb14610170578063ba9a7a5614610153578063d21220a71461012a5763dd62ed3e146100d5575f80fd5b346101275760403660031901126101275760406100f06112bf565b916100f96112d5565b9260018060a01b031681526001602052209060018060a01b03165f52602052602060405f2054604051908152f35b80fd5b50346101275780600319360112610127576007546040516001600160a01b039091168152602090f35b503461012757806003193601126101275760206040516103e88152f35b50346101275760403660031901126101275761019761018d6112bf565b6024359033611585565b602060405160018152f35b50346101275780600319360112610127576040519080600454908160011c916001811680156102a1575b60208410811461028d578386529081156102665750600114610209575b610205846101f981860382611361565b604051918291826112eb565b0390f35b600481527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b939250905b80821061024c575090915081016020016101f9826101e9565b919260018160209254838588010152019101909291610233565b60ff191660208087019190915292151560051b850190920192506101f991508390506101e9565b634e487b7160e01b83526022600452602483fd5b92607f16926101cc565b5034610127576020366003190112610127576102c56112bf565b6102cd6113e9565b6006546007546040516370a0823160e01b8152306004820152936001600160a01b039283169392909116602085602481875afa9485156104c5578295610547575b506040516370a0823160e01b815230600482015293602085602481855afa94851561053c578395610508575b503083526008602052610371610355604085205497886113b8565b61036c61036560095480936113cb565b97896113b8565b6113cb565b93851515806104ff575b61038490611315565b30156104eb5730845260086020526040842054968088106104d0578560209392826103db9360249b308a526008885203604089205587805260088652604088209081540190556103d5898286611409565b85611409565b6040516370a0823160e01b815230600482015296879182905afa9485156104c5578295610490575b506020602491604051928380926370a0823160e01b82523060048301525afa918215610484579161044d575b5061043c90604094611497565b600160055582519182526020820152f35b90506020813d60201161047c575b8161046860209383611361565b810103126104785751604061042f565b5f80fd5b3d915061045b565b604051903d90823e3d90fd5b9094506020813d6020116104bd575b816104ac60209383611361565b810103126104785751936020610403565b3d915061049f565b6040513d84823e3d90fd5b63391434e360e21b8552306004526024889052604452606484fd5b634b637e8f60e11b84526004849052602484fd5b5084151561037b565b9094506020813d602011610534575b8161052460209383611361565b810103126104785751935f61033a565b3d9150610517565b6040513d85823e3d90fd5b9094506020813d602011610573575b8161056360209383611361565b810103126104785751935f61030e565b3d9150610556565b5034610127576020366003190112610127576020906040906001600160a01b036105a36112bf565b168152600883522054604051908152f35b5034610127576020366003190112610127576024906105d16112bf565b906105f7600a546001600160701b038116916001600160701b038260701c169160e01c90565b506006546040516370a0823160e01b815230600482015295929491939260209187919082906001600160a01b03165afa9384156104c55782946109cc575b6007546040516370a0823160e01b81523060048201529650602090879060249082906001600160a01b03165afa95861561053c578396610991575b506001600160701b0316926001600160701b0361068d8587611397565b91166106998188611397565b928587101580610987575b1561094b578215801590610942575b15610906576001600160a01b03169485156108cc576009548061084f57505050906106dd916113b8565b8160038211156108415750808060011c6001810180911161082d57905b82821061080e5750505b6103e71981019081116107fa57926009546103e881018091116107e6576009558180526008602052604082206103e881540190555b83156107a85760209460406060937f58cf31e65cab5b89ba2a5f95c077120ce8315c55909038de267dccb629336342956107758860095461161e565b6009558152600888522085815401905561078f8183611497565b60405191858352868301526040820152a1604051908152f35b60405162461bcd60e51b8152602060048201526016602482015275496e73756666696369656e74206c697175696469747960501b6044820152606490fd5b634e487b7160e01b83526011600452602483fd5b634e487b7160e01b82526011600452602482fd5b9091506108248261081f81846113cb565b61161e565b60011c906106fa565b634e487b7160e01b84526011600452602484fd5b901561070457506001610704565b811515806108c3575b1561088e5761087161036c9261036c83610877976113b8565b946113b8565b8082101561088757505b92610739565b9050610881565b60405162461bcd60e51b815260206004820152600d60248201526c5a65726f20726573657276657360981b6044820152606490fd5b50821515610858565b60405162461bcd60e51b8152602060048201526012602482015271496e76616c696420746f206164647265737360701b6044820152606490fd5b60405162461bcd60e51b8152602060048201526014602482015273616464656420616d6f756e74206973207a65726f60601b6044820152606490fd5b508315156106b3565b60405162461bcd60e51b8152602060048201526014602482015273496e73756666696369656e742062616c616e636560601b6044820152606490fd5b50818810156106a4565b9095506020813d6020116109c4575b816109ad60209383611361565b810103126104785751946001600160701b03610670565b3d91506109a0565b93506020853d6020116109f9575b816109e760209383611361565b81010312610478576024945193610635565b3d91506109da565b503461012757604036600319011261012757610a1b6112bf565b610a236112d5565b60065490916001600160a01b0382161580610aa6575b15610a6b576001600160a01b03199182166001600160a01b039182161760065560078054909216921691909117905580f35b60405162461bcd60e51b8152602060048201526013602482015272105b1c9958591e481a5b9a5d1a585b1a5e9959606a1b6044820152606490fd5b506007546001600160a01b031615610a39565b5034610127578060031936011261012757602060405160128152f35b503461012757606036600319011261012757610aef6112bf565b610af76112d5565b6001600160a01b038216808452600160209081526040808620335f908152925290205460443593915f198210610b34575b50506101979350611585565b848210610b9c578015610b88573315610b745785604091610197975260016020522060018060a01b0333165f526020528360405f20910390555f80610b28565b634a1406b160e11b86526004869052602486fd5b63e602df0560e01b86526004869052602486fd5b6064868684637dc7a0d960e11b835233600452602452604452fd5b50346101275780600319360112610127576020600954604051908152f35b50346101275780600319360112610127576006546040516001600160a01b039091168152602090f35b503461012757604036600319011261012757610c186112bf565b602435903315610c95576001600160a01b0316918215610c8157604090338152600160205220825f526020528060405f20556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b634a1406b160e11b81526004819052602490fd5b63e602df0560e01b83526004839052602483fd5b503461012757806003193601126101275760606001600160701b0363ffffffff610cee600a546001600160701b038116916001600160701b038260701c169160e01c90565b9193908160405195168552166020840152166040820152f35b50346101275780600319360112610127576040519080600354908160011c91600181168015610dba575b60208410811461028d578386529081156102665750600114610d5d57610205846101f981860382611361565b600381527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b939250905b808210610da0575090915081016020016101f9826101e9565b919260018160209254838588010152019101909291610d87565b92607f1692610d31565b503461047857608036600319011261047857604435906001600160a01b038216600435602435828503610478576064359167ffffffffffffffff831161047857366023840112156104785782600401359067ffffffffffffffff8211610478573660248386010111610478576001600160701b0391610e416113e9565b811595861580976112b6575b610e5690611315565b610e7b600a546001600160701b038116916001600160701b038260701c169160e01c90565b5094169586841115806112a3575b15611266576006546007546001600160a01b039182169b911698838c14158061125c575b1561122a5761121a575b8680611209575b505082611175575b50505060206024959697604051968780926370a0823160e01b82523060048301525afa948515611135578795611140575b50602060249596604051968780926370a0823160e01b82523060048301525afa948515611135578795611101575b50610f308185611397565b8611156110f157610f52610f4c6001600160701b039286611397565b87611397565b915b1691610f608184611397565b8511156110e957610f74610f7a9184611397565b85611397565b905b80158015816110e0575b1561109b576103e88702908782046103e81488151715611087576003830292830460031417156110735790610fba91611397565b906103e885028581046103e81486151715611073576003820291808304600314901517156110735791610ff4610ffa926110009594611397565b906113b8565b926113b8565b90620f4240820291808304620f4240149015171561105f571061102e5761102691611497565b600160055580f35b60405162461bcd60e51b8152602060048201526009602482015268496e76616c6964204b60b81b6044820152606490fd5b634e487b7160e01b85526011600452602485fd5b634e487b7160e01b88526011600452602488fd5b634e487b7160e01b89526011600452602489fd5b60405162461bcd60e51b815260206004820152601960248201527f496e73756666696369656e7420696e70757420616d6f756e74000000000000006044820152606490fd5b50821515610f86565b508590610f7c565b506001600160701b038691610f54565b9094506020813d60201161112d575b8161111d60209383611361565b810103126104785751935f610f25565b3d9150611110565b6040513d89823e3d90fd5b94506020853d60201161116d575b8161115b60209383611361565b81010312610478579351936020610ef7565b3d915061114e565b813b15610478575f916024918360a48987604051988997889687946304347a1760e21b86523360048701528d8387015260448601526080606486015282608486015201848401378181018301849052601f01601f191681010301925af180156111fe576111e4575b8080610ec6565b60249596505f6111f391611361565b60205f9695506111dd565b6040513d5f823e3d90fd5b611213918a611409565b5f86610ebe565b61122585828d611409565b610eb7565b60405162461bcd60e51b815260206004820152600a602482015269496e76616c696420746f60b01b6044820152606490fd5b5089841415610ead565b60405162461bcd60e51b8152602060048201526015602482015274496e73756666696369656e7420726573657276657360581b6044820152606490fd5b506001600160701b038516861115610e89565b50841515610e4d565b600435906001600160a01b038216820361047857565b602435906001600160a01b038216820361047857565b602060409281835280519182918282860152018484015e5f828201840152601f01601f1916010190565b1561131c57565b60405162461bcd60e51b815260206004820152601a60248201527f496e73756666696369656e74206f757470757420616d6f756e740000000000006044820152606490fd5b90601f8019910116810190811067ffffffffffffffff82111761138357604052565b634e487b7160e01b5f52604160045260245ffd5b919082039182116113a457565b634e487b7160e01b5f52601160045260245ffd5b818102929181159184041417156113a457565b81156113d5570490565b634e487b7160e01b5f52601260045260245ffd5b6002600554146113fa576002600555565b633ee5aeb560e01b5f5260045ffd5b60405163a9059cbb60e01b60208281019182526001600160a01b03909416602483015260448083019590955293815290925f91611447606482611361565b519082855af1156111fe575f513d61148e57506001600160a01b0381163b155b61146e5750565b635274afe760e01b5f9081526001600160a01b0391909116600452602490fd5b60011415611467565b906001600160701b0382111580611574575b1561154457600a5460e01c8063ffffffff42161190811561153b575b50156115025760701b6dffffffffffffffffffffffffffff60701b166001600160701b0391909116174260e01b6001600160e01b03191617600a55565b60405162461bcd60e51b81526020600482015260116024820152700496e76616c69642074696d657374616d7607c1b6044820152606490fd5b9050155f6114c5565b60405162461bcd60e51b81526020600482015260086024820152674f766572666c6f7760c01b6044820152606490fd5b506001600160701b038111156114a9565b6001600160a01b031690811561160b576001600160a01b03169081156115f857805f52600860205260405f2054908382106115dd579083915f5260086020520360405f20555f52600860205260405f20908154019055565b90915063391434e360e21b5f5260045260245260445260645ffd5b63ec442f0560e01b5f525f60045260245ffd5b634b637e8f60e11b5f525f60045260245ffd5b919082018092116113a45756fea2646970667358221220ca18c285a31dd1af58a8158eb02dc4dc930ac461b4a707e61f8a734e500d172d64736f6c634300081c0033a264697066735822122000e1e513e5dc9583e79588b863352a7cd7bec68829035faf0c433c0ef3fc002a64736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class UniswapV2Factory__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(overrides) {
        return super.getDeployTransaction(overrides || {});
    }
    deploy(overrides) {
        return super.deploy(overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(UniswapV2Factory__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(UniswapV2Factory__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Router__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "UniswapV2Router__factory",
    ()=>UniswapV2Router__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_factory",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "token",
                "type": "address"
            }
        ],
        "name": "SafeERC20FailedOperation",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "pair",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "token0",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "token1",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "token0Amount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "token1Amount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "token0AmountMin",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "token1AmountMin",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amountA",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amountB",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            }
        ],
        "name": "Increment",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "step",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "pair",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            }
        ],
        "name": "RemoveEvent",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "tokenA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "tokenB",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amountADesired",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountBDesired",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountAMin",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountBMin",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            }
        ],
        "name": "addLiquidity",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "amountA",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountB",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "factory",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amountIn",
                "type": "uint256"
            },
            {
                "internalType": "address[]",
                "name": "path",
                "type": "address[]"
            }
        ],
        "name": "getAmountsOut",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "amounts",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "tokenA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "tokenB",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "liquidity",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountAMin",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountBMin",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            }
        ],
        "name": "removeLiquidity",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "amountA",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountB",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amountIn",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "amountOutMin",
                "type": "uint256"
            },
            {
                "internalType": "address[]",
                "name": "path",
                "type": "address[]"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            }
        ],
        "name": "swapExactTokensForTokens",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "amounts",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "x",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
const _bytecode = "0x60a03461008a57601f61144d38819003918201601f19168301916001600160401b0383118484101761008e5780849260209460405283398101031261008a57516001600160a01b038116810361008a5760015f556080526040516113aa90816100a382396080518181816101080152818161068a015281816107250152818161099e0152610fc80152f35b5f80fd5b634e487b7160e01b5f52604160045260245ffdfe6080806040526004361015610012575f80fd5b5f3560e01c9081630c55699c14610d635750806338ed1739146108cf578063baa2abde146106b9578063c45a015514610675578063ca3d6539146100c25763d06ca61f1461005e575f80fd5b346100be5760403660031901126100be5760243567ffffffffffffffff81116100be57366023820112156100be576100ae6100a66100ba923690602481600401359101610e46565b600435610f7a565b60405191829182610dbf565b0390f35b5f80fd5b346100be5760e03660031901126100be576100db610d7d565b6100e3610d93565b60643560443560c4356001600160a01b038116906084359060a435908390036100be577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031696871561063e576001600160a01b0381168015158061062c575b80610623575b156105ef576001600160a01b038816908082146105aa57861515806105a1575b1561056e578685111580610564575b1561051f571015610519579593949190915b60405163e6a4390560e01b81526001600160a01b0388811660048301528616602482015297602089604481845afa98891561034c575f996104f8575b506001600160a01b0389161561047e575b50604051630240bc6b60e21b81526001600160a01b03891696906060816004818b5afa90811561034c575f905f92610444575b506001600160701b031690811580610433575b156103575750508861025b83809861024a85809d5b6001600160a01b03169533876111f7565b6001600160a01b03169b338d6111f7565b6040516335313c2160e11b815260048101879052976020896024815f855af198891561034c575f99610307575b509160609a6101609694927f1321bda52d4e200f89b8eef6952fd6dfad8974f14609ae8366c7391fcdf23c8d989694604051978852602088015260408701528b860152608085015260a084015260c083015260e0820152856101008201528361012082015284610140820152a160405192835260208301526040820152f35b9593919694929098506020863d602011610344575b8161032960209383610df8565b810103126100be579451979395929491939092906060610288565b3d915061031c565b6040513d5f823e3d90fd5b6001600160701b03169061036c828285611303565b918483116103c557505084811061038f5761025b8a91809861024a85809d610239565b60405162461bcd60e51b815260206004820152600e60248201526d24b739bab33334b1b4b2b73a102160911b6044820152606490fd5b6103d0925084611303565b8181111580610429575b156103f35761025b8a9161024a9885998a92809d610239565b60405162461bcd60e51b815260206004820152600e60248201526d496e73756666696369656e74204160901b6044820152606490fd5b50838110156103da565b506001600160701b03811615610224565b6001600160701b039250610470915060603d606011610477575b6104688183610df8565b810190610f44565b5091610211565b503d61045e565b6040516364e329cb60e11b81526001600160a01b03898116600483015287166024820152919850602090829060449082905f905af190811561034c575f916104c9575b5096886101de565b6104eb915060203d6020116104f1575b6104e38183610df8565b810190610f11565b886104c1565b503d6104d9565b61051291995060203d6020116104f1576104e38183610df8565b97896101cd565b93610191565b60405162461bcd60e51b815260206004820152601a60248201527f6d696e20616d6f756e74203e2064657369726520616d6f756e740000000000006044820152606490fd5b508784111561017f565b60405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b6044820152606490fd5b50871515610170565b60405162461bcd60e51b815260206004820152601860248201527f7468697320746f6b656e732063616e2774732073616d652100000000000000006044820152606490fd5b60405162461bcd60e51b815260206004820152600c60248201526b5a45524f5f4144445245535360a01b6044820152606490fd5b50841515610150565b506001600160a01b038816151561014a565b60405162461bcd60e51b815260206004820152600f60248201526e496e76616c696420666163746f727960881b6044820152606490fd5b346100be575f3660031901126100be576040517f00000000000000000000000000000000000000000000000000000000000000006001600160a01b03168152602090f35b346100be5760e03660031901126100be5761072160206106d7610d7d565b6106df610d93565b906106e8610da9565b506106f16111d9565b60405163e6a4390560e01b81526001600160a01b0391821660048201529116602482015291829081906044820190565b03817f00000000000000000000000000000000000000000000000000000000000000006001600160a01b03165afa90811561034c575f916108b0575b506001600160a01b0316801561087957604051636eb1769f60e11b8152336004820152306024820152602081604481855afa90811561034c575f91610847575b5060443581106107f2577fa283ae84f92e83b5b281747ff43c74df07cb2cae67d7190cdd7226d73156530291606091604051916005835260208301526040820152a160015f55604080515f81525f6020820152f35b60405162461bcd60e51b815260206004820152602760248201527f556e69737761705632526f757465723a20494e53554646494349454e545f414c6044820152664c4f57414e434560c81b6064820152608490fd5b90506020813d602011610871575b8161086260209383610df8565b810103126100be57518261079d565b3d9150610855565b60405162461bcd60e51b815260206004820152600f60248201526e50616972206e6f742065786973747360881b6044820152606490fd5b6108c9915060203d6020116104f1576104e38183610df8565b8161075d565b346100be5760a03660031901126100be5760443567ffffffffffffffff81116100be57366023820112156100be57806004013567ffffffffffffffff81116100be57602482013660248360051b850101116100be57606435916001600160a01b03831683036100be576109406111d9565b61094d6002821015610ea1565b6084354211610d34576109646100a6368385610e46565b9182515f198101908111610c335761097f6024359185610ee9565b5110610cf9578115610ce5576001600160a01b0361099c82610efd565b7f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031696911692906109d483610efd565b908260011015610ce557610a20916109f0604460209301610efd565b60405163e6a4390560e01b81526001600160a01b0392831660048201529116602482015291829081906044820190565b03818a5afa93841561034c57610a5594610a4e925f91610cc6575b50610a4587610edc565b519133906111f7565b3691610e46565b5f5b81515f198101908111610c3357811015610cb4576001600160a01b03610a7d8284610ee9565b51169060018101808211610c33576001600160a01b03610a9d8286610ee9565b511692838114610c7c5783811015610c7257610abb81925b87610ee9565b51916001600160a01b03168103610c655760405163e6a4390560e01b81526001600160a01b03918216600482015290841660248201525f919060208180604481015b03818c5afa90811561034c575f91610c47575b5085516001600160a01b039190911694906001198101908111610c33578403610ba2575086935b803b156100be575f928360a492604051978895869463022c0d9f60e01b86526004860152602485015260018060a01b03166044840152608060648401528160848401525af191821561034c57600192610b92575b5001610a57565b5f610b9c91610df8565b86610b8b565b60028401808511610c3357610bfb916020916001600160a01b0390610bc7908a610ee9565b5160405163e6a4390560e01b81526001600160a01b0393841660048201529116909116602482015291829081906044820190565b03818c5afa90811561034c575f91610c15575b5093610b37565b610c2d915060203d81116104f1576104e38183610df8565b89610c0e565b634e487b7160e01b5f52601160045260245ffd5b610c5f915060203d81116104f1576104e38183610df8565b89610b10565b610afd6020855f936106f1565b610abb8492610ab5565b60405162461bcd60e51b815260206004820152601060248201526f4964656e746963616c20746f6b656e7360801b6044820152606490fd5b60015f55604051806100ba8582610dbf565b610cdf915060203d6020116104f1576104e38183610df8565b89610a3b565b634e487b7160e01b5f52603260045260245ffd5b60405162461bcd60e51b8152602060048201526013602482015272125b9cdd59999a58da595b9d081bdd5d1c1d5d606a1b6044820152606490fd5b60405162461bcd60e51b8152602060048201526007602482015266115e1c1a5c995960ca1b6044820152606490fd5b346100be575f3660031901126100be576020906001548152f35b600435906001600160a01b03821682036100be57565b602435906001600160a01b03821682036100be57565b60a435906001600160a01b03821682036100be57565b60206040818301928281528451809452019201905f5b818110610de25750505090565b8251845260209384019390920191600101610dd5565b90601f8019910116810190811067ffffffffffffffff821117610e1a57604052565b634e487b7160e01b5f52604160045260245ffd5b67ffffffffffffffff8111610e1a5760051b60200190565b9291610e5182610e2e565b93610e5f6040519586610df8565b602085848152019260051b81019182116100be57915b818310610e8157505050565b82356001600160a01b03811681036100be57815260209283019201610e75565b15610ea857565b60405162461bcd60e51b815260206004820152600c60248201526b092dcecc2d8d2c840e0c2e8d60a31b6044820152606490fd5b805115610ce55760200190565b8051821015610ce55760209160051b010190565b356001600160a01b03811681036100be5790565b908160209103126100be57516001600160a01b03811681036100be5790565b51906001600160701b03821682036100be57565b908160609103126100be57610f5881610f30565b916040610f6760208401610f30565b92015163ffffffff811681036100be5790565b9190610f8a600282511015610ea1565b805190610f9682610e2e565b91610fa46040519384610df8565b808352610fb3601f1991610e2e565b013660208401378193610fc583610edc565b527f00000000000000000000000000000000000000000000000000000000000000006001600160a01b0316935f5b82515f198101908111610c33578110156111d2576001600160a01b036110198285610ee9565b51169060018101808211610c3357611074926020906001600160a01b036110408489610ee9565b5160405163e6a4390560e01b81526001600160a01b0393841660048201529116909116602482015293849081906044820190565b03818b5afa92831561034c576004936060915f916111b4575b50604051630240bc6b60e21b815294859182906001600160a01b03165afa801561034c575f935f9161118f575b506001600160701b03806110ce858a610ee9565b519516911693801561114a57811594851580611141575b6110ee9061128e565b6103e582029182046103e503610c335761110890826112d2565b946103e883029283046103e8141715610c33578101809111610c335761113361113a916001956112e5565b9187610ee9565b5201610ff3565b508015156110e5565b60405162461bcd60e51b815260206004820152601960248201527f496e73756666696369656e7420696e70757420616d6f756e74000000000000006044820152606490fd5b90506111aa91935060603d8111610477576104688183610df8565b509290925f6110ba565b6111cc915060203d81116104f1576104e38183610df8565b5f61108d565b5093505050565b60025f54146111e85760025f55565b633ee5aeb560e01b5f5260045ffd5b6040516323b872dd60e01b60208083019182526001600160a01b039485166024840152949093166044820152606480820195909552938452925f919061123e608482610df8565b519082855af11561034c575f513d61128557506001600160a01b0381163b155b6112655750565b635274afe760e01b5f9081526001600160a01b0391909116600452602490fd5b6001141561125e565b1561129557565b60405162461bcd60e51b8152602060048201526015602482015274496e73756666696369656e7420726573657276657360581b6044820152606490fd5b81810292918115918404141715610c3357565b81156112ef570490565b634e487b7160e01b5f52601260045260245ffd5b80156113395761132d926113289183151580611330575b6113239061128e565b6112d2565b6112e5565b90565b5081151561131a565b60405162461bcd60e51b8152602060048201526013602482015272125b9cdd59999a58da595b9d08185b5bdd5b9d606a1b6044820152606490fdfea2646970667358221220e7fa1701972408a67af357e42a097e4a9992f707d62d164227b167961105757b64736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class UniswapV2Router__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(_factory, overrides) {
        return super.getDeployTransaction(_factory, overrides || {});
    }
    deploy(_factory, overrides) {
        return super.deploy(_factory, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(UniswapV2Router__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(UniswapV2Router__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Router__factory.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UniswapV2Factory__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniswapV2Factory__factory"],
    "UniswapV2Router__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniswapV2Router__factory"],
    "dexTokenSol",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__,
    "interfacesSol",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__,
    "uniswapV2PairSol",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Router__factory.ts [app-client] (ecmascript)");
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/index.ts [app-client] (ecmascript)");
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dex",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/index.ts [app-client] (ecmascript)");
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Counter__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "Counter__factory",
    ()=>Counter__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "by",
                "type": "uint256"
            }
        ],
        "name": "Increment",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "inc",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "by",
                "type": "uint256"
            }
        ],
        "name": "incBy",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "x",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
const _bytecode = "0x60808060405234601557610197908161001a8239f35b5f80fdfe6080806040526004361015610012575f80fd5b5f3560e01c9081630c55699c1461014857508063371303c0146100fc576370119d061461003d575f80fd5b346100f85760203660031901126100f85760043580156100a7575f54818101809111610093577f51af157c2eee40f68107a47a49c32fbbeb0a3c9e5cd37aa56e88e6be92368a81916020915f55604051908152a1005b634e487b7160e01b5f52601160045260245ffd5b60405162461bcd60e51b815260206004820152602360248201527f696e6342793a20696e6372656d656e742073686f756c6420626520706f73697460448201526269766560e81b6064820152608490fd5b5f80fd5b346100f8575f3660031901126100f8575f545f198114610093576001015f557f51af157c2eee40f68107a47a49c32fbbeb0a3c9e5cd37aa56e88e6be92368a81602060405160018152a1005b346100f8575f3660031901126100f8576020905f548152f3fea26469706673582212200ee72478942ca06753dad6c563ea2c18d171cffa068c9a1c611016bad33b6dd464736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class Counter__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(overrides) {
        return super.getDeployTransaction(overrides || {});
    }
    deploy(overrides) {
        return super.deploy(overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Counter__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Counter__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyNFT__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "MyNFT__factory",
    ()=>MyNFT__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "initialOwner",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "nftName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "nftSymbol",
                "type": "string"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "ERC721EnumerableForbiddenBatchMint",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "ERC721IncorrectOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "ERC721InsufficientApproval",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidOperator",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "ERC721NonexistentToken",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "index",
                "type": "uint256"
            }
        ],
        "name": "ERC721OutOfBoundsIndex",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "approved",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "operator",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "bool",
                "name": "approved",
                "type": "bool"
            }
        ],
        "name": "ApprovalForAll",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "_fromTokenId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "_toTokenId",
                "type": "uint256"
            }
        ],
        "name": "BatchMetadataUpdate",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "_tokenId",
                "type": "uint256"
            }
        ],
        "name": "MetadataUpdate",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "burn",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "getApproved",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            }
        ],
        "name": "isApprovedForAll",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "ownerOf",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "uri",
                "type": "string"
            }
        ],
        "name": "safeMintToAddress",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "safeTransferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "bytes",
                "name": "data",
                "type": "bytes"
            }
        ],
        "name": "safeTransferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            },
            {
                "internalType": "bool",
                "name": "approved",
                "type": "bool"
            }
        ],
        "name": "setApprovalForAll",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes4",
                "name": "interfaceId",
                "type": "bytes4"
            }
        ],
        "name": "supportsInterface",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "index",
                "type": "uint256"
            }
        ],
        "name": "tokenByIndex",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "index",
                "type": "uint256"
            }
        ],
        "name": "tokenOfOwnerByIndex",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "tokenURI",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x60806040523461038957611a66803803806100198161038d565b9283398101906060818303126103895780516001600160a01b03811691908290036103895760208101516001600160401b038111610389578361005d9183016103b2565b60408201519093906001600160401b0381116103895761007d92016103b2565b82519091906001600160401b03811161029d575f54600181811c9116801561037f575b602082101461027f57601f811161031d575b506020601f82116001146102bc57819293945f926102b1575b50508160011b915f199060031b1c1916175f555b81516001600160401b03811161029d57600154600181811c91168015610293575b602082101461027f57601f811161021c575b50602092601f82116001146101bb57928192935f926101b0575b50508160011b915f199060031b1c1916176001555b801561019d57600b80546001600160a01b03198116831790915560405191906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a35f600c5561166290816104048239f35b631e4fbdf760e01b5f525f60045260245ffd5b015190505f8061012c565b601f1982169360015f52805f20915f5b86811061020457508360019596106101ec575b505050811b01600155610141565b01515f1960f88460031b161c191690555f80806101de565b919260206001819286850151815501940192016101cb565b60015f527fb10e2d527612073b26eecdfd717e6a320cf44b4afac2b0732d9fcbe2b7fa0cf6601f830160051c81019160208410610275575b601f0160051c01905b81811061026a5750610112565b5f815560010161025d565b9091508190610254565b634e487b7160e01b5f52602260045260245ffd5b90607f1690610100565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100cb565b601f198216905f8052805f20915f5b818110610305575095836001959697106102ed575b505050811b015f556100df565b01515f1960f88460031b161c191690555f80806102e0565b9192602060018192868b0151815501940192016102cb565b5f80527f290decd9548b62a8d60345a988386fc84ba6bc95484008f6362f93160ef3e563601f830160051c81019160208410610375575b601f0160051c01905b81811061036a57506100b2565b5f815560010161035d565b9091508190610354565b90607f16906100a0565b5f80fd5b6040519190601f01601f191682016001600160401b0381118382101761029d57604052565b81601f82011215610389578051906001600160401b03821161029d576103e1601f8301601f191660200161038d565b928284526020838301011161038957815f9260208093018386015e830101529056fe6080806040526004361015610012575f80fd5b5f3560e01c90816301ffc9a714610cbb5750806306fdde0314610c19578063081812fc14610bdd578063095ea7b314610af357806318160ddd14610ad657806323b872dd14610abf5780632f745c5914610a4d57806342842e0e14610a1e57806342966c6814610a015780634f6ccce7146109b35780636352211e1461098357806370a0823114610958578063715018a6146108fd5780638da5cb5b146108d55780639363ac5f146103ee57806395d89b4114610324578063a22cb46514610289578063b88d4fde1461021b578063c87b56dd146101e4578063e985e9c51461018d5763f2fde38b14610103575f80fd5b346101895760203660031901126101895761011c610d7e565b6101246111a9565b6001600160a01b0316801561017657600b80546001600160a01b0319811683179091556001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3005b631e4fbdf760e01b5f525f60045260245ffd5b5f80fd5b34610189576040366003190112610189576101a6610d7e565b6101ae610d94565b9060018060a01b03165f52600560205260405f209060018060a01b03165f52602052602060ff60405f2054166040519015158152f35b34610189576020366003190112610189576102176102036004356112f4565b604051918291602083526020830190610d5a565b0390f35b3461018957608036600319011261018957610234610d7e565b61023c610d94565b906044356064359267ffffffffffffffff8411610189573660238501121561018957610275610287943690602481600401359101610e22565b92610281838383610e90565b336111d0565b005b34610189576040366003190112610189576102a2610d7e565b60243590811515809203610189576001600160a01b031690811561031157335f52600560205260405f20825f5260205260405f2060ff1981541660ff83161790556040519081527f17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c3160203392a3005b50630b61174360e31b5f5260045260245ffd5b34610189575f366003190112610189576040515f60015461034481610e58565b80845290600181169081156103ca575060011461036c575b6102178361020381850382610de4565b91905060015f527fb10e2d527612073b26eecdfd717e6a320cf44b4afac2b0732d9fcbe2b7fa0cf6915f905b8082106103b05750909150810160200161020361035c565b919260018160209254838588010152019101909291610398565b60ff191660208086019190915291151560051b84019091019150610203905061035c565b3461018957604036600319011261018957610407610d7e565b60243567ffffffffffffffff8111610189573660238201121561018957610438903690602481600401359101610e22565b600c54905f1982146108075760018201600c5560209160405161045b8482610de4565b5f81526001600160a01b0385169485156108c2575f8381526002865260409020546001600160a01b031680158015919082610891575b885f526003885260405f2060018154019055855f526002885260405f20896bffffffffffffffffffffffff60a01b8254161790558589837fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef5f80a41561081b57600854855f52600988528060405f2055600160401b81101561068d57856105218260016105399401600855611118565b90919082549060031b91821b915f19901b1916179055565b8781036107cc575b506107b9573b6106a1575b5080919293505f52600a835260405f20825167ffffffffffffffff811161068d576105778254610e58565b601f811161064a575b508493601f82116001146105ea5793819293945f926105df575b50508160011b915f199060031b1c19161790555b7ff8e1a15aba9398e019f0b49df1a4fde98ee17ae345cb5f6b5e2c27f5033e8ce782604051838152a1604051908152f35b01519050858061059a565b601f19821694835f52865f20915f5b888882106106345750508360019596971061061c575b505050811b0190556105ae565b01515f1960f88460031b161c1916905585808061060f565b60018495829395850151815501940192016105f9565b825f52855f20601f830160051c810191878410610683575b601f0160051c01905b8181106106785750610580565b5f815560010161066b565b9091508190610662565b634e487b7160e01b5f52604160045260245ffd5b836106da9160405180938192630a85bd0160e11b83523360048401525f6024840152866044840152608060648401526084830190610d5a565b03815f895af15f9181610779575b5061073f575050503d5f14610737573d9061070282610e06565b916107106040519384610de4565b82523d5f8284013e5b815191826107345783633250574960e11b5f5260045260245ffd5b01fd5b606090610719565b929391929091906001600160e01b03191663757a42ff60e11b0161076757509082918461054c565b633250574960e11b5f5260045260245ffd5b9091508481813d83116107b2575b6107918183610de4565b8101031261018957516001600160e01b0319811681036101895790866106e8565b503d610787565b6339e3563760e11b5f525f60045260245ffd5b6107d583611144565b5f19810190811161080757885f526006885260405f20815f5288528560405f2055855f526007885260405f2055610541565b634e487b7160e01b5f52601160045260245ffd5b8088146105395761082b81611144565b855f526007885260405f205490825f526006895260405f2091818103610869575b50865f52600789525f60408120555f5287525f6040812055610539565b815f52828a5260405f2054815f52838b528060405f20555f5260078a5260405f20558a61084c565b5f8681526004602052604080822080546001600160a01b031916905583825260038a52902080545f19019055610491565b633250574960e11b5f525f60045260245ffd5b34610189575f36600319011261018957600b546040516001600160a01b039091168152602090f35b34610189575f366003190112610189576109156111a9565b600b80546001600160a01b031981169091555f906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e08280a3005b3461018957602036600319011261018957602061097b610976610d7e565b611144565b604051908152f35b346101895760203660031901126101895760206109a1600435611175565b6040516001600160a01b039091168152f35b34610189576020366003190112610189576004356008548110156109eb576109dc602091611118565b90549060031b1c604051908152f35b63295f44f760e21b5f525f60045260245260445ffd5b3461018957602036600319011261018957610287336004356113b9565b3461018957610287610a2f36610daa565b9060405192610a3f602085610de4565b5f8452610281838383610e90565b3461018957604036600319011261018957610a66610d7e565b60243590610a7381611144565b821015610aa25760018060a01b03165f52600660205260405f20905f52602052602060405f2054604051908152f35b63295f44f760e21b5f5260018060a01b031660045260245260445ffd5b3461018957610287610ad036610daa565b91610e90565b34610189575f366003190112610189576020600854604051908152f35b3461018957604036600319011261018957610b0c610d7e565b602435610b1881611175565b33151580610bca575b80610b9d575b610b8a5781906001600160a01b0384811691167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9255f80a45f90815260046020526040902080546001600160a01b0319166001600160a01b03909216919091179055005b63a9fbf51f60e01b5f523360045260245ffd5b506001600160a01b0381165f90815260056020908152604080832033845290915290205460ff1615610b27565b506001600160a01b038116331415610b21565b3461018957602036600319011261018957600435610bfa81611175565b505f526004602052602060018060a01b0360405f205416604051908152f35b34610189575f366003190112610189576040515f5f54610c3881610e58565b80845290600181169081156103ca5750600114610c5f576102178361020381850382610de4565b5f8080527f290decd9548b62a8d60345a988386fc84ba6bc95484008f6362f93160ef3e563939250905b808210610ca15750909150810160200161020361035c565b919260018160209254838588010152019101909291610c89565b34610189576020366003190112610189576004359063ffffffff60e01b821680920361018957602091632483248360e11b8114908115610cfd575b5015158152f35b63780e9d6360e01b811491508115610d17575b5083610cf6565b6380ac58cd60e01b811491508115610d49575b8115610d38575b5083610d10565b6301ffc9a760e01b14905083610d31565b635b5e139f60e01b81149150610d2a565b805180835260209291819084018484015e5f828201840152601f01601f1916010190565b600435906001600160a01b038216820361018957565b602435906001600160a01b038216820361018957565b6060906003190112610189576004356001600160a01b038116810361018957906024356001600160a01b0381168103610189579060443590565b90601f8019910116810190811067ffffffffffffffff82111761068d57604052565b67ffffffffffffffff811161068d57601f01601f191660200190565b929192610e2e82610e06565b91610e3c6040519384610de4565b829481845281830111610189578281602093845f960137010152565b90600182811c92168015610e86575b6020831014610e7257565b634e487b7160e01b5f52602260045260245ffd5b91607f1691610e67565b9091906001600160a01b03831680156108c2575f838152600260205260409020546001600160a01b03169333151580611088575b5084158015611055575b825f52600360205260405f2060018154019055845f52600260205260405f20836bffffffffffffffffffffffff60a01b8254161790558483877fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef5f80a415610fd857600854845f5260096020528060405f2055600160401b81101561068d5784610521826001610f619401600855611118565b818503610f98575b50506001600160a01b0316808303610f8057505050565b6364283d7b60e01b5f5260045260245260445260645ffd5b610fa190611144565b5f19810191908211610807575f52600660205260405f20815f526020528260405f2055825f52600760205260405f20555f80610f69565b848214610f6157610fe885611144565b845f52600760205260405f205490865f52600660205260405f209181810361102a575b50855f5260076020525f60408120555f526020525f6040812055610f61565b815f528260205260405f2054815f52836020528060405f20555f52600760205260405f20555f61100b565b5f85815260046020526040902080546001600160a01b0319169055855f52600360205260405f205f198154019055610ece565b806110c7575b15611099575f610ec4565b83856110b157637e27328960e01b5f5260045260245ffd5b63177e802f60e01b5f523360045260245260445ffd5b5033851480156110f6575b8061108e57505f848152600460205260409020546001600160a01b0316331461108e565b505f85815260056020908152604080832033845290915290205460ff166110d2565b6008548110156111305760085f5260205f2001905f90565b634e487b7160e01b5f52603260045260245ffd5b6001600160a01b03168015611162575f52600360205260405f205490565b6322718ad960e21b5f525f60045260245ffd5b5f818152600260205260409020546001600160a01b0316908115611197575090565b637e27328960e01b5f5260045260245ffd5b600b546001600160a01b031633036111bd57565b63118cdaa760e01b5f523360045260245ffd5b823b6111de575b5050505050565b604051630a85bd0160e11b81526001600160a01b03918216600482015291811660248301526044820193909352608060648201529116916020908290819061122a906084830190610d5a565b03815f865af15f91816112af575b5061128d57503d15611286573d61124e81610e06565b9061125c6040519283610de4565b81523d5f602083013e5b805190816112815782633250574960e11b5f5260045260245ffd5b602001fd5b6060611266565b6001600160e01b03191663757a42ff60e11b0161076757505f808080806111d7565b9091506020813d6020116112ec575b816112cb60209383610de4565b8101031261018957516001600160e01b03198116810361018957905f611238565b3d91506112be565b6112fd81611175565b505f52600a60205260405f2060405190815f82549261131b84610e58565b80845293600181169081156113975750600114611353575b5061134092500382610de4565b5f60405161134f602082610de4565b5290565b90505f9291925260205f20905f915b81831061137b575050906020611340928201015f611333565b6020919350806001915483858801015201910190918392611362565b90506020925061134094915060ff191682840152151560051b8201015f611333565b5f818152600260205260409020546001600160a01b0390811692168015158061159f575b505081158015908161156c575b5f83815260026020526040812080546001600160a01b03191690558390857fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef8280a4156114f15750600854815f5260096020528060405f2055600160401b81101561068d57816105218260016114639401600855611118565b6008545f19810190811161080757815f52600960205261148760405f205491611118565b90549060031b1c61149b8161052184611118565b5f52600960205260405f20555f5260096020525f604081205560085480156114dd575f19016114c981611118565b8154905f199060031b1b1916905560085590565b634e487b7160e01b5f52603160045260245ffd5b15611463576114ff82611144565b815f52600760205260405f205490835f52600660205260405f2091818103611541575b50825f5260076020525f60408120555f526020525f6040812055611463565b815f528260205260405f2054815f52836020528060405f20555f52600760205260405f20555f611522565b5f83815260046020526040902080546001600160a01b0319169055835f52600360205260405f205f1981540190556113ea565b806115dd575b156115b057806113dd565b826115c85750637e27328960e01b5f5260045260245ffd5b63177e802f60e01b5f5260045260245260445ffd5b50808314801561160c575b806115a557505f828152600460205260409020546001600160a01b031681146115a5565b50825f52600560205260405f20815f5260205260ff60405f2054166115e856fea26469706673582212206461fea2e4f23317bd995f1c917d38a1b6a429b7316aad8cc9884c5ddf1d98d564736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class MyNFT__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(initialOwner, nftName, nftSymbol, overrides) {
        return super.getDeployTransaction(initialOwner, nftName, nftSymbol, overrides || {});
    }
    deploy(initialOwner, nftName, nftSymbol, overrides) {
        return super.deploy(initialOwner, nftName, nftSymbol, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MyNFT__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MyNFT__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyToken__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "MyToken__factory",
    ()=>MyToken__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "initialOwner",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "tokenName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "tokenSymbol",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "initialTokenSupply",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "allowance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientAllowance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "balance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "needed",
                "type": "uint256"
            }
        ],
        "name": "ERC20InsufficientBalance",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "ERC20InvalidSpender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Burn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Mint",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            }
        ],
        "name": "allowance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "spender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "burnToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "decimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "mintToken",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transfer",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
const _bytecode = "0x60806040523461041457610dbd8038038061001981610418565b9283398101906080818303126104145780516001600160a01b038116908190036104145760208201516001600160401b038111610414578361005c91840161043d565b60408301519093906001600160401b0381116104145760609161008091850161043d565b92015183516001600160401b03811161032557600354600181811c9116801561040a575b602082101461030757601f81116103a7575b50602094601f8211600114610344579481929394955f92610339575b50508160011b915f199060031b1c1916176003555b82516001600160401b03811161032557600454600181811c9116801561031b575b602082101461030757601f81116102a4575b506020601f821160011461024157819293945f92610236575b50508160011b915f199060031b1c1916176004555b811561022357600580546001600160a01b03198116841790915582906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3670de0b6b3a7640000810290808204670de0b6b3a7640000149015171561020f576002549080820180921161020f5760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a360405161092e908161048f8239f35b634e487b7160e01b5f52601160045260245ffd5b631e4fbdf760e01b5f525f60045260245ffd5b015190505f80610133565b601f1982169060045f52805f20915f5b81811061028c57509583600195969710610274575b505050811b01600455610148565b01515f1960f88460031b161c191690555f8080610266565b9192602060018192868b015181550194019201610251565b60045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c810191602084106102fd575b601f0160051c01905b8181106102f2575061011a565b5f81556001016102e5565b90915081906102dc565b634e487b7160e01b5f52602260045260245ffd5b90607f1690610108565b634e487b7160e01b5f52604160045260245ffd5b015190505f806100d2565b601f1982169560035f52805f20915f5b88811061038f57508360019596979810610377575b505050811b016003556100e7565b01515f1960f88460031b161c191690555f8080610369565b91926020600181928685015181550194019201610354565b60035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c81019160208410610400575b601f0160051c01905b8181106103f557506100b6565b5f81556001016103e8565b90915081906103df565b90607f16906100a4565b5f80fd5b6040519190601f01601f191682016001600160401b0381118382101761032557604052565b81601f82011215610414578051906001600160401b0382116103255761046c601f8301601f1916602001610418565b928284526020838301011161041457815f9260208093018386015e830101529056fe6080806040526004361015610012575f80fd5b5f3560e01c90816306fdde031461070257508063095ea7b31461068057806318160ddd1461066357806323b872dd14610584578063313ce5671461056957806370a0823114610532578063715018a6146104d757806379c65068146103f35780638da5cb5b146103cb57806395d89b41146102b0578063a9059cbb1461027f578063d1df306c14610190578063dd62ed3e146101405763f2fde38b146100b6575f80fd5b3461013c57602036600319011261013c576100cf6107fb565b6100d76108d1565b6001600160a01b0316801561012957600580546001600160a01b0319811683179091556001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e05f80a3005b631e4fbdf760e01b5f525f60045260245ffd5b5f80fd5b3461013c57604036600319011261013c576101596107fb565b610161610811565b6001600160a01b039182165f908152600160209081526040808320949093168252928352819020549051908152f35b3461013c57604036600319011261013c576101a96107fb565b6024356101b46108d1565b6101c6670de0b6b3a764000082610827565b916001600160a01b0316801561026c57805f525f60205260405f2054838110610252576020845f94957fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef938587528684520360408620558060025403600255604051908152a37fb90306ad06b2a6ff86ddc9327db583062895ef6540e62dc50add009db5b356eb5f80a2005b915063391434e360e21b5f5260045260245260445260645ffd5b634b637e8f60e11b5f525f60045260245ffd5b3461013c57604036600319011261013c576102a561029b6107fb565b602435903361083a565b602060405160018152f35b3461013c575f36600319011261013c576040515f6004548060011c906001811680156103c1575b6020831081146103ad57828552908115610391575060011461033c575b50819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b0390f35b634e487b7160e01b5f52604160045260245ffd5b905060045f527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b5f905b82821061037b575060209150820101826102f4565b6001816020925483858801015201910190610366565b90506020925060ff191682840152151560051b820101826102f4565b634e487b7160e01b5f52602260045260245ffd5b91607f16916102d7565b3461013c575f36600319011261013c576005546040516001600160a01b039091168152602090f35b3461013c57604036600319011261013c5761040c6107fb565b602435906104186108d1565b61042a670de0b6b3a764000083610827565b6001600160a01b039091169081156104c457600254908082018092116104b05760207fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef915f9360025584845283825260408420818154019055604051908152a37f07883703ed0e86588a40d76551c92f8a4b329e3bf19765e0e6749473c1a846655f80a2005b634e487b7160e01b5f52601160045260245ffd5b63ec442f0560e01b5f525f60045260245ffd5b3461013c575f36600319011261013c576104ef6108d1565b600580546001600160a01b031981169091555f906001600160a01b03167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e08280a3005b3461013c57602036600319011261013c576001600160a01b036105536107fb565b165f525f602052602060405f2054604051908152f35b3461013c575f36600319011261013c57602060405160128152f35b3461013c57606036600319011261013c5761059d6107fb565b6105a5610811565b6001600160a01b0382165f818152600160209081526040808320338452909152902054909260443592915f1981106105e3575b506102a5935061083a565b838110610648578415610635573315610622576102a5945f52600160205260405f2060018060a01b0333165f526020528360405f2091039055846105d8565b634a1406b160e11b5f525f60045260245ffd5b63e602df0560e01b5f525f60045260245ffd5b8390637dc7a0d960e11b5f523360045260245260445260645ffd5b3461013c575f36600319011261013c576020600254604051908152f35b3461013c57604036600319011261013c576106996107fb565b602435903315610635576001600160a01b031690811561062257335f52600160205260405f20825f526020528060405f20556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b3461013c575f36600319011261013c575f6003548060011c906001811680156107c7575b6020831081146103ad5782855290811561039157506001146107725750819003601f01601f191681019067ffffffffffffffff82118183101761032857610324829182604052826107d1565b905060035f527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b5f905b8282106107b1575060209150820101826102f4565b600181602092548385880101520191019061079c565b91607f1691610726565b602060409281835280519182918282860152018484015e5f828201840152601f01601f1916010190565b600435906001600160a01b038216820361013c57565b602435906001600160a01b038216820361013c57565b818102929181159184041417156104b057565b6001600160a01b031690811561026c576001600160a01b03169182156104c457815f525f60205260405f20548181106108b857817fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92602092855f525f84520360405f2055845f525f825260405f20818154019055604051908152a3565b8263391434e360e21b5f5260045260245260445260645ffd5b6005546001600160a01b031633036108e557565b63118cdaa760e01b5f523360045260245ffdfea26469706673582212204f224eb85069852f9ade2c449cc4357654f5df5001b061e508be3fa87038b9bc64736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class MyToken__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(initialOwner, tokenName, tokenSymbol, initialTokenSupply, overrides) {
        return super.getDeployTransaction(initialOwner, tokenName, tokenSymbol, initialTokenSupply, overrides || {});
    }
    deploy(initialOwner, tokenName, tokenSymbol, initialTokenSupply, overrides) {
        return super.deploy(initialOwner, tokenName, tokenSymbol, initialTokenSupply, overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MyToken__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MyToken__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/NFTMarketPlace__factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([
    "NFTMarketPlace__factory",
    ()=>NFTMarketPlace__factory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/contract/factory.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ethers/lib.esm/abi/interface.js [app-client] (ecmascript) <locals>");
;
;
const _abi = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "orderId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            }
        ],
        "name": "OrderCancelled",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "orderId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "seller",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "nftContract",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "cid",
                "type": "string"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "paymentToken",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "bool",
                "name": "isActive",
                "type": "bool"
            },
            {
                "indexed": false,
                "internalType": "bool",
                "name": "isEscrowed",
                "type": "bool"
            }
        ],
        "name": "OrderCreated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "orderId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "buyer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            }
        ],
        "name": "OrderExecuted",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "admin",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_orderId",
                "type": "uint256"
            }
        ],
        "name": "buyNFT",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_orderId",
                "type": "uint256"
            }
        ],
        "name": "cancelOrder",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "nftContract",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "paymentToken",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "cid",
                "type": "string"
            }
        ],
        "name": "createOrder",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "nftContract",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "paymentToken",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "cid",
                "type": "string"
            }
        ],
        "name": "createOrderWithEscrow",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "nextOrderId",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "orders",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "orderId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "seller",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "nftContract",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "string",
                "name": "cid",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "paymentToken",
                "type": "address"
            },
            {
                "internalType": "bool",
                "name": "isActive",
                "type": "bool"
            },
            {
                "internalType": "bool",
                "name": "isEscrowed",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "platformFee",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "stateMutability": "payable",
        "type": "receive"
    }
];
const _bytecode = "0x6080806040523460305760015f819055601960025580546001600160a01b031916331790556114d190816100358239f35b5f80fdfe608080604052600436101561001c575b50361561001a575f80fd5b005b5f905f3560e01c90816326232a2e146110ee575080632a58b330146110d1578063514fcac714610f7857806351ed828814610a95578063a85c38ef14610940578063c9adacb714610516578063d945ede8146100a75763f851a4400361000f57346100a457806003193601126100a4576001546040516001600160a01b039091168152602090f35b80fd5b50346100a4576100b6366111d3565b919293906100c261145d565b6040516331a9108f60e11b8152600481018690526020816024816001600160a01b0387165afa80156104bd5761010a9188916104f7575b506001600160a01b03163314611369565b60405163e985e9c560e01b81523360048201523060248201526020816044816001600160a01b0387165afa9081156104bd5787916104c8575b508015610443575b610154906113ac565b61015f8415156113f8565b6004549261016c8461143b565b60045560405161017b81611140565b848152602081013381526040820160018060a01b03861681526060830189815260808401918583528960a086015260018060a01b03871660c0860152600160e08601528b610100860152888c52600360205260408c20938551855560018060a01b03905116600185019060018060a01b03166001600160601b0360a01b82541617905560018060a01b03905116600284019060018060a01b03166001600160601b0360a01b8254161790555160038301555180519067ffffffffffffffff821161042f5761024c6004840154611108565b601f81116103ea575b506020908b601f84116001146103665793836103289694610100946006945f51602061147c5f395f51905f529c9b9a989261035b575b50508160011b915f199060031b1c19161760048201555b60a084810151600583015560c085015192909101805460e08601516001600160a81b03199091166001600160a01b03949094169390931792151590911b60ff60a01b16919091178155915b0151815460ff60a81b191690151560a81b60ff60a81b161790556040516001600160a01b03909416845260e060208501819052840190611193565b94604083015260018060a01b03166060820152426080820152600160a08201528560c08201528033940390a46001815580f35b015190505f8061028b565b50600484018c52818c209190601f1984168d5b8181106103d2575084610100946006945f51602061147c5f395f51905f529c9b9a98946103289a98600195106103ba575b505050811b0160048201556102a2565b01515f1960f88460031b161c191690555f80806103aa565b92936020600181928786015181550195019301610379565b600484018c5260208c20601f840160051c810160208510610428575b8d601f840160051c8301821061041e57505050610255565b8155600101610406565b5080610406565b634e487b7160e01b8b52604160045260248bfd5b5060405163020604bf60e21b8152600481018690526020816024816001600160a01b0387165afa80156104bd5761015491889161048e575b506001600160a01b03163014905061014b565b6104b0915060203d6020116104b6575b6104a88183611171565b81019061134a565b5f61047b565b503d61049e565b6040513d89823e3d90fd5b6104ea915060203d6020116104f0575b6104e28183611171565b8101906112b7565b5f610143565b503d6104d8565b610510915060203d6020116104b6576104a88183611171565b5f6100f9565b50346100a457610525366111d3565b9192939061053161145d565b6040516331a9108f60e11b8152600481018690526020816024816001600160a01b0387165afa80156104bd576105789188916104f757506001600160a01b03163314611369565b60405163e985e9c560e01b81523360048201523060248201526020816044816001600160a01b0387165afa9081156104bd578791610921575b5080156108b7575b6105c2906113ac565b6105cd8415156113f8565b6001600160a01b0382163b156108a8576040516323b872dd60e01b81523360048201523060248201526044810186905286908181606481836001600160a01b0389165af180156108ac57610893575b50506004549261062b8461143b565b60045560405161063a81611140565b848152602081013381526040820160018060a01b03861681526060830189815260808401918583528960a086015260018060a01b03871660c0860152600160e08601526001610100860152888c52600360205260408c20938551855560018060a01b03905116600185019060018060a01b03166001600160601b0360a01b82541617905560018060a01b03905116600284019060018060a01b03166001600160601b0360a01b8254161790555160038301555180519067ffffffffffffffff821161042f5761070c6004840154611108565b601f811161084e575b506020908b601f84116001146107e35793836107af9694610100946006945f51602061147c5f395f51905f529c9b9a989261035b5750508160011b915f199060031b1c191617600482015560a084810151600583015560c085015192909101805460e08601516001600160a81b03199091166001600160a01b03949094169390931792151590911b60ff60a01b16919091178155916102ed565b94604083015260018060a01b03166060820152426080820152600160a0820152600160c08201528033940390a46001815580f35b50600484018c52818c209190601f1984168d5b818110610836575084610100946006945f51602061147c5f395f51905f529c9b9a98946107af9a98600195106103ba57505050811b0160048201556102a2565b929360206001819287860151815501950193016107f6565b600484018c5260208c20601f840160051c81016020851061088c575b8d601f840160051c8301821061088257505050610715565b815560010161086a565b508061086a565b8161089d91611171565b6108a857855f61061c565b8580fd5b6040513d84823e3d90fd5b5060405163020604bf60e21b8152600481018690526020816024816001600160a01b0387165afa80156104bd576105c2918891610902575b506001600160a01b0316301490506105b9565b61091b915060203d6020116104b6576104a88183611171565b5f6108ef565b61093a915060203d6020116104f0576104e28183611171565b5f6105b1565b50346100a45760203660031901126100a457600435815260036020526040812080549060018060a01b036001820154169260018060a01b036002830154169060038301546004840191604051928181549161099a83611108565b8087529260018116908115610a6b5750600114610a2f575b505050916109fe916109c98260ff96950383611171565b600660058701549601549360405198899889526020890152604088015260608701526101206080870152610120860190611193565b9260a085015260018060a01b03811660c0850152818160a01c16151560e085015260a81c1615156101008301520390f35b9080935052602082205b818310610a515750508201602001816109c9846109b2565b600181602092949394548385890101520191019190610a39565b60ff191660208089019190915293151560051b870190930193508492506109c991508590506109b2565b5060203660031901126100a457600435610aad61145d565b8082526003602052604082206006810190815490610ad060ff8360a01c1661126b565b60018101546001600160a01b0316338114610f335760018060a01b0360028301541690600560038401549301549360018060a01b0316600254808602908682041486151715610f1f576103e890049485810391818311610f0b5780610d1057503403610ccb578780808093855af1610b4661131b565b5015610c8657610b7087808080809860018060a01b03600154165af1610b6a61131b565b506112cf565b845460a81c60ff1615610c1b5750803b15610c17576040516323b872dd60e01b8152306004820152336024820152604481019290925282908290606490829084905af180156108ac57610c02575b50505b805460ff60a01b191690556040514281523391907f9b32d7714729bdcd899b9c5460b1ec55a813e10e7a51271f146949e4e19f7b9990602090a36001815580f35b81610c0c91611171565b610c1757825f610bbe565b8280fd5b9091823b15610c82576040516323b872dd60e01b81526001600160a01b0392909216600483015233602483015260448201529082908290606490829084905af180156108ac57610c6d575b5050610bc1565b81610c7791611171565b610c1757825f610c66565b8380fd5b60405162461bcd60e51b815260206004820152601760248201527fe58d96e5aeb62045544820e8bdace8b4a6e5a4b1e8b4a50000000000000000006044820152606490fd5b60405162461bcd60e51b815260206004820152601d60248201527fe694afe4bb98e79a842045544820e695b0e9878fe4b88de58cb9e9858d0000006044820152606490fd5b604051636eb1769f60e11b815233600482015230602482015290969291906020816044818b5afa908115610f00578b91610eca575b5010610e85576040516323b872dd60e01b81523360048201526001600160a01b038416602482015260448101919091526020816064818c8a5af1908115610e7a578991610e5b575b5015610e16576001546040516323b872dd60e01b81523360048201526001600160a01b039091166024820152604481019190915287946020908290606490829089905af18015610e0b57610de7918691610dec57506112cf565b610b70565b610e05915060203d6020116104f0576104e28183611171565b5f610b6a565b6040513d87823e3d90fd5b60405162461bcd60e51b815260206004820152601860248201527fe58d96e5aeb6e4bba3e5b881e8bdace8b4a6e5a4b1e8b4a500000000000000006044820152606490fd5b610e74915060203d6020116104f0576104e28183611171565b5f610d8d565b6040513d8b823e3d90fd5b60405162461bcd60e51b815260206004820152601e60248201527fe8afb7e58588e68e88e69d83e5b9b3e58fb0e8bdace7a7bbe4bba3e5b88100006044820152606490fd5b90506020813d602011610ef8575b81610ee560209383611171565b81010312610ef457515f610d45565b8a80fd5b3d9150610ed8565b6040513d8d823e3d90fd5b634e487b7160e01b8a52601160045260248afd5b634e487b7160e01b89526011600452602489fd5b60405162461bcd60e51b815260206004820152601960248201527fe4b88de883bde8b4ade4b9b0e887aae5b7b1e79a84204e4654000000000000006044820152606490fd5b503461109357602036600319011261109357600435610f9561145d565b805f52600360205260405f2060068101908154610fb760ff8260a01c1661126b565b60018201546001600160a01b0316903382036110975760a81c60ff16611012575b5050805460ff60a01b1916905542907faa2a006d186dc89a3d6851834c85d16226329ac40bcad6531a5756a38ed1c90f8380a36001815580f35b600360018060a01b03600284015416920154823b15611093576040516323b872dd60e01b81523060048201526001600160a01b039290921660248301526044820152905f908290606490829084905af1801561108857611073575b80610fd8565b6110809193505f90611171565b5f915f61106d565b6040513d5f823e3d90fd5b5f80fd5b60405162461bcd60e51b8152602060048201526012602482015271e697a0e69d83e58f96e6b688e8aea2e58d9560701b6044820152606490fd5b34611093575f366003190112611093576020600454604051908152f35b34611093575f366003190112611093576020906002548152f35b90600182811c92168015611136575b602083101461112257565b634e487b7160e01b5f52602260045260245ffd5b91607f1691611117565b610120810190811067ffffffffffffffff82111761115d57604052565b634e487b7160e01b5f52604160045260245ffd5b90601f8019910116810190811067ffffffffffffffff82111761115d57604052565b805180835260209291819084018484015e5f828201840152601f01601f1916010190565b67ffffffffffffffff811161115d57601f01601f191660200190565b60a0600319820112611093576004356001600160a01b0381168103611093579160243591604435916064356001600160a01b0381168103611093579160843567ffffffffffffffff811161109357816023820112156110935780600401359061123b826111b7565b926112496040519485611171565b8284526024838301011161109357815f92602460209301838601378301015290565b1561127257565b60405162461bcd60e51b815260206004820152601860248201527fe8aea2e58d95e697a0e69588e68896e5b7b2e58f96e6b68800000000000000006044820152606490fd5b90816020910312611093575180151581036110935790565b156112d657565b60405162461bcd60e51b815260206004820152601b60248201527fe5b9b3e58fb0e6898be7bbade8b4b9e8bdace8b4a6e5a4b1e8b4a500000000006044820152606490fd5b3d15611345573d9061132c826111b7565b9161133a6040519384611171565b82523d5f602084013e565b606090565b9081602091031261109357516001600160a01b03811681036110935790565b1561137057565b60405162461bcd60e51b8152602060048201526014602482015273e4b88de698af204e465420e68980e69c89e8808560601b6044820152606490fd5b156113b357565b60405162461bcd60e51b815260206004820152601c60248201527fe8afb7e58588e68e88e69d83e5b9b3e58fb0e8bdace7a7bb204e4654000000006044820152606490fd5b156113ff57565b60405162461bcd60e51b81526020600482015260146024820152730e4bbb7e6a0bce5bf85e9a1bbe5a4a7e4ba8e20360641b6044820152606490fd5b5f1981146114495760010190565b634e487b7160e01b5f52601160045260245ffd5b60025f541461146c5760025f55565b633ee5aeb560e01b5f5260045ffdfeca2b119696253bb319cbcae97b5bc18e7981b51f3460b960e8b9c355d666358fa2646970667358221220f4c736ec680eba71ea3ebbb41f33d12ed2ccfb9f7aebc71dfc0dd0418c9317b964736f6c634300081c0033";
const isSuperArgs = (xs)=>xs.length > 1;
class NFTMarketPlace__factory extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$factory$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractFactory"] {
    getDeployTransaction(overrides) {
        return super.getDeployTransaction(overrides || {});
    }
    deploy(overrides) {
        return super.deploy(overrides || {});
    }
    connect(runner) {
        return super.connect(runner);
    }
    static createInterface() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$abi$2f$interface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Interface"](_abi);
    }
    attach(address) {
        return super.attach(address);
    }
    static connect(address, runner) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$contract$2f$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Contract"](address, _abi, runner);
    }
    constructor(...args){
        if (isSuperArgs(args)) {
            super(...args);
        } else {
            super(_abi, _bytecode, args[0]);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(NFTMarketPlace__factory, "bytecode", _bytecode);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(NFTMarketPlace__factory, "abi", _abi);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Counter_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Counter__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyNFT_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyNFT__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyToken_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyToken__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$NFTMarketPlace_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/NFTMarketPlace__factory.ts [app-client] (ecmascript)");
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/factories/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Counter__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Counter_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Counter__factory"],
    "MyNFT__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyNFT_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MyNFT__factory"],
    "MyToken__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyToken_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MyToken__factory"],
    "NFTMarketPlace__factory",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$NFTMarketPlace_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NFTMarketPlace__factory"],
    "swap",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Counter_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Counter__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyNFT_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyNFT__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyToken_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyToken__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$NFTMarketPlace_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/NFTMarketPlace__factory.ts [app-client] (ecmascript)");
}),
"[project]/web3/web3_simple_demo/web/app/typechain-types/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* Autogenerated file. Do not edit manually. */ /* tslint:disable */ /* eslint-disable */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Counter_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Counter__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyNFT_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyNFT__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyToken_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyToken__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$NFTMarketPlace_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/NFTMarketPlace__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenA_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenA__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenB_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenB__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenC_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenC__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Pair__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$Interfaces$2e$sol$2f$IUniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/Interfaces.sol/IUniswapV2Router__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$IUniswapV2Callee_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/IUniswapV2Callee__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$UniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/UniswapV2Pair__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Router__factory.ts [app-client] (ecmascript)");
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/constants/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BACKEND_DEMAIN",
    ()=>BACKEND_DEMAIN,
    "CONTRACTS_ADDRESSE",
    ()=>CONTRACTS_ADDRESSE,
    "IPFS_GATEWAY",
    ()=>IPFS_GATEWAY,
    "RPC_URL",
    ()=>RPC_URL,
    "pairABI",
    ()=>pairABI
]);
const IPFS_GATEWAY = 'https://tan-capable-tiger-275.mypinata.cloud/ipfs/'; // pinata ipfs 地址
const RPC_URL = 'https://sepolia.infura.io/v3/fa962aafbec041adb087971619a3d26d';
const BACKEND_DEMAIN = 'http://localhost:4000' // 请求backend 项目域名
;
const CONTRACTS_ADDRESSE = {
    0xaa36a7: {
        NFT_CONTRACT_ADDRESS: '0x85bDe626feCEA85d3F9de0A7c124fF09ddc8324f',
        COIN_CONTRACT_ADDRESS: '0xb1591B2Cb244B30478afb093dd691567208bC356',
        MARKET_CONTRACT_ADDRESS: '0x95D3c809924cD8AfEb281C1916d156bff9498804',
        FACTORY_CONTRACT_ADDRESS: '0x1b82cB7a3B560480d50FAc679C2E3019dB44EBe7',
        ROUTER_CONTRACT_ADDRESS: '0xB0EE237f2758ab2dA3f26A9C7bd8033eDA580547',
        PAIR_CONTRACT_ADDRESS: '0x99Afb9D450889095B74bA0869D2A2a4aEa214a19',
        TOKENA_CONTRACT_ADDRESS: '0xdde3Ac2E8eC5599e02F85e59721fF2a1e5Fe8c9B',
        TOKENB_CONTRACT_ADDRESS: '0x30847a25e5079200E6618797eC2d9A1d295b1ac0',
        TOKENC_CONTRACT_ADDRESS: '0xd67F27c8F7707a7b005280d0ef4e3C8AD1Fe3D0c'
    },
    0x13882: {
        NFT_CONTRACT_ADDRESS: '0xf49c6E1328A2893922f76b66De29C306fF4e3981',
        COIN_CONTRACT_ADDRESS: '0x9519FC0D44003Be8277F60B7b56511Fa4fDacE6D',
        MARKET_CONTRACT_ADDRESS: '0xA205986041e1f6BcD9461D21d52E2aa4A2eD5B0C',
        TOKENA_CONTRACT_ADDRESS: '0x61BB8F17Ea594697fB151428f99Eb0b40dEf9bA2',
        TOKENB_CONTRACT_ADDRESS: '0xB1f3124007061EE149c1c0c4D9cDacb0D4A031b9',
        TOKENC_CONTRACT_ADDRESS: '0x314A107EAf025B70B941D8338e267011584F8b4c',
        FACTORY_CONTRACT_ADDRESS: '0xdd23162437A321A6e7b96392E4DbD5e079f81424',
        ROUTER_CONTRACT_ADDRESS: '0x2f88C13836e93451C5fbEF5D5D9Eb9aF2654b67c',
        PAIR_CONTRACT_ADDRESS: '0x47Ee406ceE13aC5815aBA3dB095143E6671Cf6c5'
    },
    31337: {
        NFT_CONTRACT_ADDRESS: '0xf49c6E1328A2893922f76b66De29C306fF4e3981',
        COIN_CONTRACT_ADDRESS: '0x9519FC0D44003Be8277F60B7b56511Fa4fDacE6D',
        MARKET_CONTRACT_ADDRESS: '0xA205986041e1f6BcD9461D21d52E2aa4A2eD5B0C',
        TOKENA_CONTRACT_ADDRESS: '0x610178dA211FEF7D417bC0e6FeD39F05609AD788',
        TOKENB_CONTRACT_ADDRESS: '0xB7f8BC63BbcaD18155201308C8f3540b07f84F5e',
        TOKENC_CONTRACT_ADDRESS: '0xA51c1fc2f0D1a1b8494Ed1FE312d7C3a78Ed91C0',
        FACTORY_CONTRACT_ADDRESS: '0x0DCd1Bf9A1b36cE34237eEaFef220932846BCD82',
        PAIR_CONTRACT_ADDRESS: '0x9A676e781A523b5d0C0e43731313A708CB607508',
        ROUTER_CONTRACT_ADDRESS: '0x0B306BF915C4d645ff596e518fAf3F9669b97016'
    }
};
const pairABI = [
    "function token0() external view returns (address)",
    "function token1() external view returns (address)",
    "function getReserves() external view returns (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)",
    "function totalSupply() external view returns (uint256)",
    "function balanceOf(address) public view returns (uint256)",
    "function approve(address, uint256) public virtual returns (bool)"
];
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/contexts/ContractContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/contexts/ContractContext.tsx
__turbopack_context__.s([
    "ContractProvider",
    ()=>ContractProvider,
    "useContracts",
    ()=>useContracts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/WalletContext.tsx [app-client] (ecmascript)"); // 获取 signer
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/NetworkContext.tsx [app-client] (ecmascript)"); // 获取 chainId
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/features/network/networkSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
// 导入 TypeChain 工厂类、实例类
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyToken_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyToken__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyNFT_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/MyNFT__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$NFTMarketPlace_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/NFTMarketPlace__factory.ts [app-client] (ecmascript)");
// 导入合约地址配置
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/constants/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const ContractContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useContracts = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ContractContext);
    if (!context) {
        throw new Error('useContracts must be used within ContractProvider');
    }
    return context;
};
_s(useContracts, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const ContractProvider = (param)=>{
    let { children } = param;
    _s1();
    // 从 WalletContext 获取 signer
    const { signer } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWallet"])();
    // 从 NetworkContext 获取 chainId
    const { chainId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNetwork"])();
    // 存储合约实例的状态
    const [instances, setInstances] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        myToken: null,
        myNFT: null,
        NFTMarketPlace: null,
        // dexRouter: null,
        // dexPair: null,
        isLoading: true,
        error: null
    });
    // Redux dispatch
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])();
    // 当 signer 或 chainId 变化时，重新创建合约实例
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContractProvider.useEffect": ()=>{
            console.log("signer || chainId 发生变化");
            // 重置状态：开始加载
            setInstances({
                "ContractProvider.useEffect": (prev)=>({
                        ...prev,
                        isLoading: true,
                        error: null
                    })
            }["ContractProvider.useEffect"]);
            // 若缺少 signer 或 chainId，无法创建实例
            if (!signer || !chainId) {
                setInstances({
                    myToken: null,
                    myNFT: null,
                    NFTMarketPlace: null,
                    // dexRouter: null,
                    // dexPair: null,
                    isLoading: false,
                    error: '缺少 signer 或 chainId'
                });
                return;
            }
            try {
                // 创建合约实例（使用 TypeChain 工厂类，确保类型安全）
                const myToken = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyToken_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MyToken__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].COIN_CONTRACT_ADDRESS, signer);
                const myNFT = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$MyNFT_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MyNFT__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].NFT_CONTRACT_ADDRESS, signer);
                const NFTMarketPlace = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$NFTMarketPlace_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NFTMarketPlace__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].MARKET_CONTRACT_ADDRESS, signer);
                // const dexRouter = DexRouter__factory.connect(
                //   CONTRACTS_ADDRESSE[chainId].ROUTER_CONTRACT_ADDRESS,
                //   signer
                // );
                // const dexPair = DexPair__factory.connect(
                //   CONTRACTS_ADDRESSE[chainId].PAIR_CONTRACT_ADDRESS,
                //   signer
                // );
                // console.log('---DexRouter', dexRouter)
                // console.log('---DexPair', dexPair)
                console.log("NFT 合约实例修改完成");
                // 更新实例状态
                setInstances({
                    myToken,
                    myNFT,
                    NFTMarketPlace,
                    // dexRouter,
                    // dexPair,
                    isLoading: false,
                    error: null
                });
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setContractAddress"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId]));
            } catch (err) {
                // 捕获创建实例时的错误（如地址无效）
                setInstances({
                    myToken: null,
                    myNFT: null,
                    NFTMarketPlace: null,
                    // dexRouter: null,
                    // dexPair: null,
                    isLoading: false,
                    error: "创建合约实例失败：".concat(err.message)
                });
            }
        }
    }["ContractProvider.useEffect"], [
        signer
    ]); // 依赖 signer 和 chainId，变化时重新执行
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ContractContext.Provider, {
        value: instances,
        children: children
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/contexts/ContractContext.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(ContractProvider, "+J63zpM9hsTw5DV3GWhHgZjmRe4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWallet"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNetwork"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"]
    ];
});
_c = ContractProvider;
var _c;
__turbopack_context__.k.register(_c, "ContractProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/contexts/DexContractContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/contexts/ContractContext.tsx
__turbopack_context__.s([
    "DexContractProvider",
    ()=>DexContractProvider,
    "useContracts",
    ()=>useContracts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/WalletContext.tsx [app-client] (ecmascript)"); // 获取 signer
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/NetworkContext.tsx [app-client] (ecmascript)"); // 获取 chainId
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/features/network/networkSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
// 导入 TypeChain 工厂类、实例类
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Factory__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$UniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Pair.sol/UniswapV2Pair__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/UniswapV2Router__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenA_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenA__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenB_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenB__factory.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenC_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/typechain-types/factories/Swap/DEX/DexToken.sol/TokenC__factory.ts [app-client] (ecmascript)");
// 导入合约地址配置
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/constants/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const ContractContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useContracts = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ContractContext);
    if (!context) {
        throw new Error('useContracts must be used within ContractProvider');
    }
    return context;
};
_s(useContracts, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const DexContractProvider = (param)=>{
    let { children } = param;
    _s1();
    // 从 WalletContext 获取 signer
    const { signer } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWallet"])();
    // 从 NetworkContext 获取 chainId
    const { chainId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNetwork"])();
    // 存储合约实例的状态
    const [instances, setInstances] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        tokenAContract: null,
        tokenBContract: null,
        tokenCContract: null,
        uniswapV2Factory: null,
        uniswapV2Pair: null,
        uniswapV2Router: null,
        isLoading: true,
        error: null
    });
    // Redux dispatch
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])();
    // 当 signer 或 chainId 变化时，重新创建合约实例
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DexContractProvider.useEffect": ()=>{
            console.log("signer || chainId 发生变化");
            // 重置状态：开始加载
            setInstances({
                "DexContractProvider.useEffect": (prev)=>({
                        ...prev,
                        isLoading: true,
                        error: null
                    })
            }["DexContractProvider.useEffect"]);
            // 若缺少 signer 或 chainId，无法创建实例
            if (!signer || !chainId) {
                setInstances({
                    tokenAContract: null,
                    tokenBContract: null,
                    tokenCContract: null,
                    uniswapV2Factory: null,
                    uniswapV2Pair: null,
                    uniswapV2Router: null,
                    isLoading: false,
                    error: '缺少 signer 或 chainId'
                });
                return;
            }
            try {
                // 创建合约实例（使用 TypeChain 工厂类，确保类型安全）
                const tokenAContract = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenA_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenA__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].TOKENA_CONTRACT_ADDRESS, signer);
                const tokenBContract = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenB_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenB__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].TOKENB_CONTRACT_ADDRESS, signer);
                const tokenCContract = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$DexToken$2e$sol$2f$TokenC_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenC__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].TOKENC_CONTRACT_ADDRESS, signer);
                const uniswapV2Factory = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Factory_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniswapV2Factory__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].FACTORY_CONTRACT_ADDRESS, signer);
                const uniswapV2Pair = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Pair$2e$sol$2f$UniswapV2Pair_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniswapV2Pair__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].PAIR_CONTRACT_ADDRESS, signer);
                const uniswapV2Router = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$typechain$2d$types$2f$factories$2f$Swap$2f$DEX$2f$UniswapV2Router_$5f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniswapV2Router__factory"].connect(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId].ROUTER_CONTRACT_ADDRESS, signer);
                console.log('uniswapV2Router', uniswapV2Router.target);
                // 更新实例状态
                setInstances({
                    tokenAContract,
                    tokenBContract,
                    tokenCContract,
                    uniswapV2Factory,
                    uniswapV2Pair,
                    uniswapV2Router,
                    isLoading: false,
                    error: null
                });
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setContractAddress"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTRACTS_ADDRESSE"][chainId]));
            } catch (err) {
                // 捕获创建实例时的错误（如地址无效）
                setInstances({
                    tokenAContract: null,
                    tokenBContract: null,
                    tokenCContract: null,
                    uniswapV2Factory: null,
                    uniswapV2Pair: null,
                    uniswapV2Router: null,
                    isLoading: false,
                    error: "创建合约实例失败：".concat(err.message)
                });
            }
        }
    }["DexContractProvider.useEffect"], [
        signer
    ]); // 依赖 signer 和 chainId，变化时重新执行
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ContractContext.Provider, {
        value: instances,
        children: children
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/contexts/DexContractContext.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(DexContractProvider, "fdbJWNrLOxtKN3kQUWyFXr6Lco4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWallet"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNetwork"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"]
    ];
});
_c = DexContractProvider;
var _c;
__turbopack_context__.k.register(_c, "DexContractProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/contexts/CombinedProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CombinedProvider",
    ()=>CombinedProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/NetworkContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/WalletContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/ContractContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$DexContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/DexContractContext.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
const CombinedProvider = (param)=>{
    let { children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$NetworkContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NetworkProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$WalletContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContractProvider"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$DexContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DexContractProvider"], {
                    children: children
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/contexts/CombinedProvider.tsx",
                    lineNumber: 17,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/contexts/CombinedProvider.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/web3/web3_simple_demo/web/app/contexts/CombinedProvider.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/contexts/CombinedProvider.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = CombinedProvider;
var _c;
__turbopack_context__.k.register(_c, "CombinedProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/store/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/store/index.ts
__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/features/network/networkSlice.ts [app-client] (ecmascript)"); // 网络状态（chainId）
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$wallet$2f$walletSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/features/wallet/walletSlice.ts [app-client] (ecmascript)"); // 钱包状态（signer）
;
;
;
const makeStore = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$wallet$2f$walletSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            network: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$features$2f$network$2f$networkSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
        }
    });
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/layout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$CombinedProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/contexts/CombinedProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/store/index.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
// 封装网络监听逻辑的组件（避免在 RootLayout 中写过多逻辑）
// 客户端初始化 Redux Store
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$store$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStore"])();
function RootLayout(param) {
    let { children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
                store: store,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PrivyProvider"], {
                    appId: "cmgvtsoyg00qyl10c90rl26z4",
                    config: {
                        // 可选配置：自定义登录方式、主题等
                        loginMethods: [
                            'wallet'
                        ],
                        appearance: {
                            theme: 'light',
                            accentColor: '#6366f1'
                        },
                        walletConnectCloudProjectId: '',
                        externalWallets: {
                            walletConnect: {
                                enabled: false
                            },
                            disableAllExternalWallets: false
                        }
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$CombinedProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CombinedProvider"], {
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/layout.tsx",
                        lineNumber: 43,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/layout.tsx",
                    lineNumber: 23,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/layout.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/web3/web3_simple_demo/web/app/layout.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/web3/web3_simple_demo/web/app/layout.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = RootLayout;
var _c;
__turbopack_context__.k.register(_c, "RootLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=web3_web3_simple_demo_web_app_4d3789c7._.js.map