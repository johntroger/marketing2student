<?php
declare(strict_types=1);

/**
 * Dynamic OG / SEO meta injector for Marketing2Student SPA on Apache + PHP.
 * Replaces 980+ static pre-rendered <route>/index.html files so FTPS deploys
 * only transfer changed JS/CSS chunks + og-routes.json instead of ~1,000 HTML files.
 */

$indexPath = __DIR__ . '/index.html';
if (!is_file($indexPath)) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Application index.html not found.';
    exit;
}

$html = file_get_contents($indexPath);
if ($html === false) {
    http_response_code(500);
    exit;
}

$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($requestUri, PHP_URL_PATH);
if (!is_string($path) || $path === '') {
    $path = '/';
}
$normalizedRoute = '/' . trim($path, '/');
if ($normalizedRoute !== '/' && substr($normalizedRoute, -1) === '/') {
    $normalizedRoute = rtrim($normalizedRoute, '/');
}

$routesPath = __DIR__ . '/og-routes.json';
if ($normalizedRoute !== '/' && is_file($routesPath)) {
    $raw = file_get_contents($routesPath);
    $routes = is_string($raw) ? json_decode($raw, true) : null;
    if (is_array($routes) && isset($routes[$normalizedRoute]) && is_array($routes[$normalizedRoute])) {
        $meta = $routes[$normalizedRoute];
        $rawTitle = (string)($meta['title'] ?? '');
        if ($rawTitle !== '') {
            $fullTitle = strpos($rawTitle, 'Marketing2Student') !== false
                ? $rawTitle
                : $rawTitle . ' | Marketing2Student';
            $safeTitle = htmlspecialchars($fullTitle, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
            $safeDesc = htmlspecialchars((string)($meta['description'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
            $safeUrl = htmlspecialchars((string)($meta['canonicalUrl'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
            $safeImage = htmlspecialchars((string)($meta['ogImage'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
            $safeType = htmlspecialchars((string)($meta['ogType'] ?? 'website'), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

            $html = preg_replace('/<title>[\s\S]*?<\/title>/i', '<title>' . $safeTitle . '</title>', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i', '<meta name="description" content="' . $safeDesc . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:type" content="' . $safeType . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:url" content="' . $safeUrl . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:title" content="' . $safeTitle . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i', '<meta property="og:description" content="' . $safeDesc . '" />', $html, 1) ?? $html;
            $html = preg_replace(
                '/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i',
                '<meta property="og:image" content="' . $safeImage . '" />' . "\n    "
                . '<meta property="og:image:width" content="1200" />' . "\n    "
                . '<meta property="og:image:height" content="630" />',
                $html,
                1
            ) ?? $html;
            $html = preg_replace('/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i', '<meta name="twitter:url" content="' . $safeUrl . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i', '<meta name="twitter:title" content="' . $safeTitle . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i', '<meta name="twitter:description" content="' . $safeDesc . '" />', $html, 1) ?? $html;
            $html = preg_replace('/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i', '<meta name="twitter:image" content="' . $safeImage . '" />', $html, 1) ?? $html;

            if (preg_match('/<link\s+rel="canonical"/i', $html)) {
                $html = preg_replace('/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i', '<link rel="canonical" href="' . $safeUrl . '" />', $html, 1) ?? $html;
            } else {
                $html = str_replace('</head>', '    <link rel="canonical" href="' . $safeUrl . '" />' . "\n  </head>", $html);
            }
        }
    }
}

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-cache, no-store, must-revalidate');
echo $html;
