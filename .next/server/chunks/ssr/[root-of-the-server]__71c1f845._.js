module.exports = [
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[project]/web3/web3_simple_demo/web/app/axios/index.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/constants/index.ts [app-ssr] (ecmascript)");
;
;
// 创建 Axios 实例
const service = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$constants$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BACKEND_DEMAIN"],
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
    const source = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].CancelToken.source();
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
    if (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].isCancel(error)) {
        // 主动取消的请求（如重复请求），不提示错误
        return Promise.reject(error);
    } else if (!error.response) {
    // 无响应（网络中断或超时）
    //   ElMessage.error("网络异常，请检查网络连接");
    // message.error({
    //     content: '网络异常，请检查网络连接',
    // })
    } else {
        // 有响应但状态码非 2xx（如 500 服务器错误）
        const status = error.response.status;
        const message = error.response.data?.message || `请求失败（${status}）`;
    // message.error({
    //     content: `请求失败（${status})`,
    // })
    //   ElMessage.error(message);
    }
    return Promise.reject(error);
});
const __TURBOPACK__default__export__ = service;
}),
"[project]/web3/web3_simple_demo/web/app/axios/nft.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchApi",
    ()=>fetchApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/axios/index.ts [app-ssr] (ecmascript)");
;
const fetchApi = (url, params = {}, config = {})=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        method: "get",
        url,
        params,
        ...config
    });
};
}),
"[project]/web3/web3_simple_demo/web/app/nft/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/button/index.js [app-ssr] (ecmascript) <locals> <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/image/index.js [app-ssr] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$spin$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Spin$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/spin/index.js [app-ssr] (ecmascript) <export default as Spin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$nft$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/axios/nft.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/nft/page.module.css [app-ssr] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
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
// 定义动画变体
const variants = {
    inactive: {
        y: 40,
        opacity: 0
    },
    active: {
        y: 0,
        opacity: 1
    }
};
const NFT = ()=>{
    const { address } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"])((state)=>state.wallet);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [nftList, setNftList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(); // all nft order list
    const [isHovered, setIsHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(''); // controlle hover state in each nft item
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (address) {
            getNFTList();
        }
    }, [
        address
    ]);
    // get the nft list in the nft trade platform
    const getNFTList = async ()=>{
        try {
            const { resultObj } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$axios$2f$nft$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchApi"])('/api/orders/active', {
                page: 1,
                limit: 10
            });
            setNftList(resultObj);
        } catch (err) {}
    };
    // click nft item to view detail page
    const onClickNft = (orderId, tokenId)=>{
        router.push(`/nft/orderDetail?orderId=${orderId}&tokenId=${tokenId}`);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].opt_list,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                "TOTAL：",
                                nftList?.length || 0,
                                " ITEMS"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__["Button"], {
                            style: {
                                background: '#8127DA',
                                border: 'none',
                                color: '#fff'
                            },
                            onClick: ()=>{
                                router.push('/nft/addNft');
                            },
                            children: "Add NFT"
                        }, void 0, false, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$spin$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Spin$3e$__["Spin"], {
                spinning: !nftList,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].nft_list,
                    children: nftList?.length ? nftList?.map((item)=>{
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].nft_item,
                            whileHover: {
                                scale: 1.02
                            },
                            onHoverStart: ()=>setIsHovered(item?.tokenId.toString()),
                            onHoverEnd: ()=>setIsHovered(''),
                            onClick: ()=>{
                                onClickNft(item?.orderId, item?.tokenId);
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].nft_img,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                                        preview: false,
                                        src: item?.nftInfo?.image
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                        lineNumber: 71,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                    lineNumber: 70,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].nft_info,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].top,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].single_line,
                                                    children: [
                                                        item?.nftInfo?.name,
                                                        "哈哈哈好好"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                                    lineNumber: 76,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].token_id,
                                                    children: [
                                                        "#",
                                                        item?.tokenId
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                                    lineNumber: 77,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                            lineNumber: 75,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].detail,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].price_label,
                                                    children: "Price"
                                                }, void 0, false, {
                                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].price_value,
                                                    children: [
                                                        item?.price,
                                                        " ETH"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                            lineNumber: 79,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].buy_now,
                                    variants: variants,
                                    initial: "inactive",
                                    animate: isHovered == item?.tokenId.toString() ? "active" : "inactive",
                                    transition: {
                                        duration: 0.3
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Buy now"
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                        lineNumber: 91,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                    lineNumber: 84,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, item?.tokenId, true, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                            lineNumber: 63,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0));
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: "/nothing.png",
                                alt: "no orders",
                                width: 400,
                                height: 400,
                                style: {
                                    width: '400px',
                                    margin: '200px auto 20px'
                                }
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                lineNumber: 98,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    color: '#fff',
                                    textAlign: 'center',
                                    fontSize: '24px'
                                },
                                children: "No NFTS"
                            }, void 0, false, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                                lineNumber: 99,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                        lineNumber: 97,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                    lineNumber: 59,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/web3/web3_simple_demo/web/app/nft/page.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = NFT;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__71c1f845._.js.map