
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/swap-capture/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/swap-capture"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 449, hash: 'd58133a3c9a5eec8efa5d5cdee3a005891c126cdff1b9324b7f2b6a5e16ec1cf', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 962, hash: '1eba95ab417ea8435d564796925d18410b5ca9932b2f85a1c8209c94779d1eff', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 20009, hash: '43b9ea5b724233363afcb6d1a3391bd074f95d852025c6608fc596b863245441', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
