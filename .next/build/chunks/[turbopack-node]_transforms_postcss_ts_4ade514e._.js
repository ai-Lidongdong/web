module.exports = [
"[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/web3/web3_simple_demo/web/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "build/chunks/cc3a1_fc03dc6b._.js",
  "build/chunks/[root-of-the-server]__956771fa._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/web3/web3_simple_demo/web/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript)");
    });
});
}),
];