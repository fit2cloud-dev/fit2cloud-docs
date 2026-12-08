// @ts-check
// 专门用于「导出 MaxKB 静态预览包」的构建配置。
// 与 docusaurus.preview-maxkb.config.js 的区别只有两点：
//   1) noIndex: true —— 生成 <meta name="robots" content="noindex, nofollow">，不被搜索引擎收录；
//   2) 去掉 Google Analytics(gtag) —— 预览流量不应计入官方统计后台。
// 其余（baseUrl 根路径、只构建 maxkb 实例、搜索索引、样式）完全继承。
import baseConfig from './docusaurus.preview-maxkb.config.js';

const GA_HOST = 'googletagmanager.com';

const config = {
  ...baseConfig,
  noIndex: true,
  headTags: (baseConfig.headTags || []).filter((tag) => {
    const src = tag?.attributes?.src || '';
    const html = tag?.innerHTML || '';
    return !src.includes(GA_HOST) && !html.includes('G-PRP2HJ49K6');
  }),
};

export default config;
