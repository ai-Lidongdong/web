(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "description": "page-module__I8IecW__description",
  "img_box": "page-module__I8IecW__img_box",
  "key": "page-module__I8IecW__key",
  "name": "page-module__I8IecW__name",
  "nft_img": "page-module__I8IecW__nft_img",
  "nft_info": "page-module__I8IecW__nft_info",
  "nft_item": "page-module__I8IecW__nft_item",
  "order_detail": "page-module__I8IecW__order_detail",
  "order_item": "page-module__I8IecW__order_item",
  "sale_but": "page-module__I8IecW__sale_but",
  "traits": "page-module__I8IecW__traits",
  "value": "page-module__I8IecW__value",
  "wrap": "page-module__I8IecW__wrap",
});
}),
"[project]/web3/web3_simple_demo/web/app/axios/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/constants/index.ts [app-client] (ecmascript)");
;
;
// 创建 Axios 实例
const service = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BACKEND_DEMAIN"],
    timeout: 10000,
    headers: {
        "Content-Type": "application/json;charset=utf-8" // 默认请求头
    }
});
// 存储当前所有请求的取消函数（用于取消请求）
const cancelTokenSourceMap = new Map();
/**
 * 生成请求唯一标识（用于取消重复请求）
 * @param {Object} config - Axios 请求配置
 */ const getRequestKey = (config)=>{
    const { method, url, params, data } = config;
    return [
        method,
        url,
        JSON.stringify(params),
        JSON.stringify(data)
    ].join("&");
};
// 请求拦截器：处理请求发送前的逻辑
service.interceptors.request.use((config)=>{
    // 1. 添加 Token（如需要身份验证的接口）
    // 2. 处理重复请求：取消之前未完成的同类型请求
    const requestKey = getRequestKey(config);
    // 如果已有相同请求的取消函数，执行取消
    if (cancelTokenSourceMap.has(requestKey)) {
        cancelTokenSourceMap.delete(requestKey);
    }
    // 创建新的取消令牌
    const source = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].CancelToken.source();
    config.cancelToken = source.token;
    cancelTokenSourceMap.set(requestKey, source.cancel);
    return config;
}, (error)=>{
    // 请求发送失败（如参数错误）
    return Promise.reject(error);
});
// 响应拦截器：处理接口返回后的逻辑
service.interceptors.response.use((response)=>{
    // 1. 移除当前请求的取消函数
    const requestKey = getRequestKey(response.config);
    cancelTokenSourceMap.delete(requestKey);
    // 2. 解析响应数据（假设后端统一返回 { code, data, message } 格式）
    const { status, data } = response;
    // 3. 根据业务状态码处理
    if (status === 200) {
        // 成功：返回核心数据
        return data;
    } else if (status === 401) {
        // 未授权（Token 过期或无效）：清除 Token 并跳转登录页
        //   ElMessage.error(message || "登录已过期，请重新登录");
        // message.error({
        //     content: '登录已过期，请重新登录',
        // })
        setTimeout(()=>{
            window.location.href = "/login"; // 跳转到登录页
        }, 1000);
        return Promise.reject(new Error('未授权'));
    } else {
        // 其他业务错误（如参数错误、服务器异常）
        //   ElMessage.error(message || "接口请求失败");
        // message.error({
        //     content: '接口请求失败',
        // })
        return Promise.reject(new Error('业务错误'));
    }
}, (error)=>{
    // 1. 移除当前请求的取消函数（如果存在）
    if (error.config) {
        const requestKey = getRequestKey(error.config);
        cancelTokenSourceMap.delete(requestKey);
    }
    // 2. 处理网络错误或超时
    if (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isCancel(error)) {
        // 主动取消的请求（如重复请求），不提示错误
        return Promise.reject(error);
    } else if (!error.response) {
    // 无响应（网络中断或超时）
    //   ElMessage.error("网络异常，请检查网络连接");
    // message.error({
    //     content: '网络异常，请检查网络连接',
    // })
    } else {
        var _error_response_data;
        // 有响应但状态码非 2xx（如 500 服务器错误）
        const status = error.response.status;
        const message = ((_error_response_data = error.response.data) === null || _error_response_data === void 0 ? void 0 : _error_response_data.message) || "请求失败（".concat(status, "）");
    // message.error({
    //     content: `请求失败（${status})`,
    // })
    //   ElMessage.error(message);
    }
    return Promise.reject(error);
});
const __TURBOPACK__default__export__ = service;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/axios/nft.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchApi",
    ()=>fetchApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/axios/index.ts [app-client] (ecmascript)");
;
const fetchApi = function(url) {
    let params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, config = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        method: "get",
        url,
        params,
        ...config
    });
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/button/index.js [app-client] (ecmascript) <locals> <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/image/index.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.module.css [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/utils/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$nft$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/axios/nft.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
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
const NFTDetail = ()=>{
    var _nftInfo_attributes;
    _s();
    const { myToken, NFTMarketPlace } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContracts"])();
    const { address } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "NFTDetail.useSelector": (state)=>state.wallet
    }["NFTDetail.useSelector"]);
    const { CONTRACTS_ADDRESSE } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "NFTDetail.useSelector": (state)=>state.network
    }["NFTDetail.useSelector"]);
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const orderId = searchParams.get('orderId');
    const [nftInfo, setNftInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [orderInfo, setOrderInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const getNfTInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NFTDetail.useCallback[getNfTInfo]": async ()=>{
            if (!orderId) {
                return;
            }
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$nft$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchApi"])("/api/orders/".concat(orderId));
            const metadata = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchNFTMetadata"])(result === null || result === void 0 ? void 0 : result.cid);
            setNftInfo(metadata);
            setOrderInfo(result);
        }
    }["NFTDetail.useCallback[getNfTInfo]"], [
        orderId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NFTDetail.useEffect": ()=>{
            getNfTInfo();
        }
    }["NFTDetail.useEffect"], [
        getNfTInfo
    ]);
    //  approve the platform to transfer coin on behalf of user
    const onApprovePlatformTransferCoin = async ()=>{
        if (window.ethereum) {
            try {
                const allowanceAmount = await (myToken === null || myToken === void 0 ? void 0 : myToken.allowance(address, CONTRACTS_ADDRESSE.MARKET_CONTRACT_ADDRESS));
                const orderPrice = Number(orderInfo === null || orderInfo === void 0 ? void 0 : orderInfo.price);
                if (!allowanceAmount || Number(allowanceAmount) < orderPrice) {
                    const tx = await (myToken === null || myToken === void 0 ? void 0 : myToken.approve(CONTRACTS_ADDRESSE.MARKET_CONTRACT_ADDRESS, orderPrice));
                    if (!tx) {
                        return false;
                    }
                    await tx.wait();
                    return true;
                }
                return true;
            } catch (error) {
                console.log('error:', error);
            }
        }
    };
    // buy nft
    const onCancelOrder = async ()=>{
        const { orderId } = orderInfo || {};
        if (window.ethereum) {
            var _this;
            // create ethereum provider and signer instance
            const isApprove = await onApprovePlatformTransferCoin();
            if (!isApprove) {
                return;
            }
            if (!orderId) {
                return;
            }
            // 1. 连接钱包
            await (NFTMarketPlace === null || NFTMarketPlace === void 0 ? void 0 : NFTMarketPlace.cancelOrder(orderId));
            (_this = NFTMarketPlace) === null || _this === void 0 ? void 0 : _this.on("OrderCancelled", async (a, b)=>{
                console.log('22', a, b);
                router.replace("/nft/myNft");
            });
        }
    };
    const onBuyNft = async ()=>{
        const { orderId } = orderInfo || {};
        if (window.ethereum) {
            var // 监听合约的 Mint 事件，铸造完成后刷新余额
            _this;
            const isApprove = await onApprovePlatformTransferCoin();
            if (!isApprove) {
                return;
            }
            if (!orderId) {
                return;
            }
            await (NFTMarketPlace === null || NFTMarketPlace === void 0 ? void 0 : NFTMarketPlace.buyNFT(orderId));
            (_this = NFTMarketPlace) === null || _this === void 0 ? void 0 : _this.on("OrderExecuted", async ()=>{
                router.replace('/nft/myNft');
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].img_box,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_img,
                    alt: "",
                    width: 200,
                    height: 280,
                    src: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.image
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                    lineNumber: 102,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 101,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].name,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.name
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 111,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: (orderInfo === null || orderInfo === void 0 ? void 0 : orderInfo.isEscrowed) ? 'isEscrowed' : ''
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 112,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 110,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].description,
                children: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.description
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 114,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].external_url,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.external_url,
                    children: "external url"
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                    lineNumber: 116,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 115,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_info,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].traits,
                        children: "Trait type"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 119,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    nftInfo === null || nftInfo === void 0 ? void 0 : (_nftInfo_attributes = nftInfo.attributes) === null || _nftInfo_attributes === void 0 ? void 0 : _nftInfo_attributes.map((item, index)=>{
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_item,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].key,
                                    children: item === null || item === void 0 ? void 0 : item.trait_type
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                    lineNumber: 127,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].value,
                                    children: item === null || item === void 0 ? void 0 : item.value
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                    lineNumber: 128,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, "".concat(item.trait_type, "-").concat(index), true, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                            lineNumber: 126,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0));
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 118,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].order_detail,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Order Detail"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 135,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].order_item,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: "Price"
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                lineNumber: 137,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    orderInfo === null || orderInfo === void 0 ? void 0 : orderInfo.price,
                                    " ETH"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                lineNumber: 138,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 136,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].order_item,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: "Create Date"
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                lineNumber: 141,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: (orderInfo === null || orderInfo === void 0 ? void 0 : orderInfo.createdAt) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timestampToDate"])(orderInfo.createdAt) : ''
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                lineNumber: 142,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 140,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].order_item,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: "Seller"
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                lineNumber: 145,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: orderInfo === null || orderInfo === void 0 ? void 0 : orderInfo.seller
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                                lineNumber: 146,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                        lineNumber: 144,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 134,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            (orderInfo === null || orderInfo === void 0 ? void 0 : orderInfo.seller) === 'address' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__["Button"], {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sale_but,
                onClick: onCancelOrder,
                children: "Cancel Order"
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 150,
                columnNumber: 51
            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__["Button"], {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$orderDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sale_but,
                onClick: onBuyNft,
                children: "Buy Nft"
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
                lineNumber: 151,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/web3/web3_simple_demo/web/app/nft/orderDetail/page.tsx",
        lineNumber: 100,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(NFTDetail, "oK6wheqAi4jOx1FCToTQC3w35Ls=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContracts"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = NFTDetail;
const __TURBOPACK__default__export__ = NFTDetail;
var _c;
__turbopack_context__.k.register(_c, "NFTDetail");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=web3_web3_simple_demo_web_app_82594178._.js.map