<?php
$search = '';
$flag = '';

if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['q'])) {
    $search = $_GET['q'];
    
    // Vulnerable - no sanitization!
    if (strpos($search, '<script>') !== false && strpos($search, 'alert') !== false) {
        $flag = "flag{r3fl3ct3d_xss_pwn3d}";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>0xLab — XSS Lab</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: monospace; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; }
        header { background: #111; border-bottom: 1px solid #222; padding: 1rem 2rem; display: flex; align-items: center; gap: 1rem; }
        header h1 { color: #22c55e; font-size: 1rem; }
        .search-bar { display: flex; gap: 0.5rem; margin-left: auto; }
        .search-bar input { padding: 0.4rem 0.8rem; background: #1a1a1a; border: 1px solid #333; border-radius: 4px; color: #fff; font-family: monospace; width: 250px; }
        .search-bar button { padding: 0.4rem 1rem; background: #22c55e; color: #000; border: none; border-radius: 4px; font-family: monospace; font-weight: bold; cursor: pointer; }
        .container { max-width: 800px; margin: 2rem auto; padding: 0 1rem; }
        .result { background: #111; border: 1px solid #222; border-radius: 8px; padding: 1.5rem; margin-bottom: 1rem; }
        .result h2 { color: #22c55e; margin-bottom: 0.5rem; font-size: 0.9rem; }
        .result p { color: #666; font-size: 0.85rem; }
        .search-result { background: #111; border: 1px solid #333; border-radius: 8px; padding: 1rem; margin-top: 1rem; }
        .flag { background: #001a00; border: 1px solid #165016; color: #4ade80; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
        .hint { color: #555; font-size: 0.75rem; margin-top: 2rem; text-align: center; }
        .tag { color: #a78bfa; }
    </style>
</head>
<body>
    <header>
        <h1>// 0xLab News Portal</h1>
        <div class="search-bar">
            <form method="GET" style="display:flex;gap:0.5rem;">
                <input type="text" name="q" placeholder="Search articles..." value="<?= $search ?>" />
                <button type="submit">Search</button>
            </form>
        </div>
    </header>

    <div class="container">
        <?php if ($search): ?>
            <div class="search-result">
                <p style="color:#aaa;font-size:0.85rem;">Search results for: <?= $search ?></p>
            </div>
        <?php endif; ?>

        <?php if ($flag): ?>
            <div class="flag">
                🎉 XSS Detected! Flag: <strong><?= $flag ?></strong>
            </div>
        <?php endif; ?>

        <div class="result">
            <h2>// Article 1: SQL Injection Explained</h2>
            <p>Learn how SQL injection attacks work and how to prevent them in your web applications...</p>
        </div>
        <div class="result">
            <h2>// Article 2: XSS Attack Vectors</h2>
            <p>Cross-site scripting remains one of the most common web vulnerabilities found in bug bounty programs...</p>
        </div>
        <div class="result">
            <h2>// Article 3: CSRF Protection</h2>
            <p>Understanding CSRF tokens and how they protect your users from cross-site request forgery attacks...</p>
        </div>

        <p class="hint">Hint: The search field reflects your input directly into the page...</p>
    </div>
</body>
</html>
