(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "description": "page-module__OQTE9W__description",
  "form": "page-module__OQTE9W__form",
  "header": "page-module__OQTE9W__header",
  "img": "page-module__OQTE9W__img",
  "img_box": "page-module__OQTE9W__img_box",
  "key": "page-module__OQTE9W__key",
  "name": "page-module__OQTE9W__name",
  "nft_img": "page-module__OQTE9W__nft_img",
  "nft_info": "page-module__OQTE9W__nft_info",
  "nft_item": "page-module__OQTE9W__nft_item",
  "sale_but": "page-module__OQTE9W__sale_but",
  "talbe_box": "page-module__OQTE9W__talbe_box",
  "traits": "page-module__OQTE9W__traits",
  "upload_img": "page-module__OQTE9W__upload_img",
  "value": "page-module__OQTE9W__value",
  "wrap": "page-module__OQTE9W__wrap",
});
}),
"[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/button/index.js [app-client] (ecmascript) <locals> <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/image/index.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$modal$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/modal/index.js [app-client] (ecmascript) <export default as Modal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/form/index.js [app-client] (ecmascript) <export default as Form>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/input/index.js [app-client] (ecmascript) <export default as Input>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$switch$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Switch$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/antd/es/switch/index.js [app-client] (ecmascript) <export default as Switch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/utils/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.module.css [app-client] (css module)");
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
const layout = {
    labelCol: {
        span: 6
    },
    wrapperCol: {
        span: 16
    }
};
const NFTDetail = ()=>{
    var _nftInfo_attributes;
    _s();
    const { myNFT, NFTMarketPlace } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContracts"])();
    const { address } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "NFTDetail.useSelector": (state)=>state.wallet
    }["NFTDetail.useSelector"]);
    const { CONTRACTS_ADDRESSE } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "NFTDetail.useSelector": (state)=>state.network
    }["NFTDetail.useSelector"]);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const tokenId = searchParams.get('tokenId');
    const [nftCid, setNftCid] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [nftInfo, setNftInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [openModal, setOpenModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const getNftDetail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NFTDetail.useCallback[getNftDetail]": async ()=>{
            if (!myNFT || !tokenId) {
                return;
            }
            const cid = await myNFT.tokenURI(tokenId);
            const metadata = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchNFTMetadata"])(cid);
            setNftInfo(metadata);
            setNftCid(cid);
        }
    }["NFTDetail.useCallback[getNftDetail]"], [
        myNFT,
        tokenId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NFTDetail.useEffect": ()=>{
            if (myNFT) {
                getNftDetail();
            }
        }
    }["NFTDetail.useEffect"], [
        myNFT,
        getNftDetail
    ]);
    // open the modal to create order by nft
    const onSaleNFT = async ()=>{
        setOpenModal(true);
    };
    // create a order by nft
    const onCreateOrder = async (event)=>{
        const { nftContract, tokenId, price, paymentToken } = event;
        if (window.ethereum) {
            try {
                var _this;
                const isApproved = await (myNFT === null || myNFT === void 0 ? void 0 : myNFT.isApprovedForAll(address, CONTRACTS_ADDRESSE === null || CONTRACTS_ADDRESSE === void 0 ? void 0 : CONTRACTS_ADDRESSE.MARKET_CONTRACT_ADDRESS));
                if (!isApproved) {
                    // 授权：允许 operator 操作调用者的所有 NFT
                    await (myNFT === null || myNFT === void 0 ? void 0 : myNFT.setApprovalForAll(CONTRACTS_ADDRESSE === null || CONTRACTS_ADDRESSE === void 0 ? void 0 : CONTRACTS_ADDRESSE.MARKET_CONTRACT_ADDRESS, true));
                }
                await (NFTMarketPlace === null || NFTMarketPlace === void 0 ? void 0 : NFTMarketPlace.createOrderWithEscrow(nftContract, tokenId, price, paymentToken, nftCid));
                (_this = NFTMarketPlace) === null || _this === void 0 ? void 0 : _this.on("OrderCreated", async (a, b, c, d, e)=>{
                    setOpenModal(false);
                    router.replace('/nft');
                });
            } catch (err) {
                console.error('----err', err);
            }
        }
    };
    var _nftInfo_name;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].img_box,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_img,
                    alt: "",
                    width: 200,
                    src: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.image
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                    lineNumber: 84,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 83,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].name,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.name
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                        lineNumber: 92,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: "Active"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                        lineNumber: 93,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 91,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].description,
                children: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.description
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 95,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].external_url,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.external_url,
                    children: "external url"
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                    lineNumber: 97,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 96,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_info,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].traits,
                        children: "Trait type"
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                        lineNumber: 100,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    nftInfo === null || nftInfo === void 0 ? void 0 : (_nftInfo_attributes = nftInfo.attributes) === null || _nftInfo_attributes === void 0 ? void 0 : _nftInfo_attributes.map((item, index)=>{
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nft_item,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].key,
                                    children: item === null || item === void 0 ? void 0 : item.trait_type
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                    lineNumber: 109,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].value,
                                    children: item === null || item === void 0 ? void 0 : item.value
                                }, void 0, false, {
                                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                    lineNumber: 110,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, "".concat(item.trait_type, "-").concat(index), true, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                            lineNumber: 108,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0));
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 99,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__["Button"], {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sale_but,
                onClick: onSaleNFT,
                children: "Sale"
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 116,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$modal$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
                title: "Create Order",
                open: openModal,
                width: 900,
                height: 700,
                onCancel: ()=>{
                    setOpenModal(false);
                },
                footer: false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].talbe_box,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$nft$2f$nftDetail$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].form,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"], {
                                ...layout,
                                name: "nest-messages",
                                onFinish: onCreateOrder,
                                initialValues: {
                                    name: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.name,
                                    description: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.description,
                                    tokenId,
                                    nftContract: CONTRACTS_ADDRESSE === null || CONTRACTS_ADDRESSE === void 0 ? void 0 : CONTRACTS_ADDRESSE.NFT_CONTRACT_ADDRESS,
                                    paymentToken: CONTRACTS_ADDRESSE === null || CONTRACTS_ADDRESSE === void 0 ? void 0 : CONTRACTS_ADDRESSE.COIN_CONTRACT_ADDRESS,
                                    isEscrowed: true
                                },
                                style: {
                                    width: 600
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        label: "Image",
                                        valuePropName: "fileList",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$image$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                                            width: 200,
                                            src: nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.image,
                                            alt: (_nftInfo_name = nftInfo === null || nftInfo === void 0 ? void 0 : nftInfo.name) !== null && _nftInfo_name !== void 0 ? _nftInfo_name : ''
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 144,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 143,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "name",
                                        label: "Name",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"], {
                                            disabled: true
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 147,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 146,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "description",
                                        label: "paymentToken",
                                        rules: [
                                            {
                                                required: true
                                            }
                                        ],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"].TextArea, {
                                            disabled: true
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 150,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 149,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "description",
                                        label: "Description",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"], {
                                            disabled: true
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 153,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 152,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "tokenId",
                                        label: "tokenId",
                                        rules: [
                                            {
                                                required: true
                                            }
                                        ],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"], {
                                            disabled: true
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 156,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 155,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "nftContract",
                                        label: "NFT Contarct",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"], {
                                            disabled: true
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 159,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 158,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "paymentToken",
                                        label: "Token Contarct",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"], {
                                            disabled: true
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 162,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "price",
                                        label: "Price",
                                        rules: [
                                            {
                                                required: true
                                            }
                                        ],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$input$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Input$3e$__["Input"], {
                                            placeholder: "please input price of the nft"
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 165,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 164,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        name: "isEscrowed",
                                        label: "is escrowed",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$switch$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Switch$3e$__["Switch"], {}, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 168,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 167,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$form$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Form$3e$__["Form"].Item, {
                                        label: null,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$antd$2f$es$2f$button$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__default__as__Button$3e$__["Button"], {
                                            type: "primary",
                                            htmlType: "submit",
                                            children: "Create Order"
                                        }, void 0, false, {
                                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                            lineNumber: 171,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                                lineNumber: 128,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                            lineNumber: 127,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                        lineNumber: 126,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                    lineNumber: 125,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
                lineNumber: 117,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/web3/web3_simple_demo/web/app/nft/nftDetail/page.tsx",
        lineNumber: 82,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(NFTDetail, "HZTADMz08UOgh43DorUiZveSM9I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$app$2f$contexts$2f$ContractContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContracts"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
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

//# sourceMappingURL=web3_web3_simple_demo_web_app_nft_nftDetail_85e444b5._.js.map