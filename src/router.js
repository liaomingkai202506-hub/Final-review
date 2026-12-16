// 轻量 Hash 路由，兼容 GitHub Pages 任意子路径与离线打开。

export function parseHash(hash = location.hash) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const segs = pathPart.split('/').filter(Boolean).map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
  const query = Object.fromEntries(new URLSearchParams(queryPart));
  const tab = segs[0] || 'today';
  return { tab, segs, query, raw };
}

export function go(path) {
  const target = path.startsWith('#') ? path : `#/${path.replace(/^\/+/, '')}`;
  if (location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = target;
  }
}

export function docUrl(docId, slug = null, sessionId = null) {
  let url = `#/doc/${encodeURIComponent(docId)}`;
  if (slug) url += `/${encodeURIComponent(slug)}`;
  if (sessionId) url += `?session=${encodeURIComponent(sessionId)}`;
  return url;
}
