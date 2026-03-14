<?php
$output = '';
$flag = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['host'])) {
    $host = $_POST['host'];
    
    // Vulnerable - no sanitization!
    $output = shell_exec("ping -c 2 " . $host);
    
    if (strpos($host, ';') !== false || strpos($host, '|') !== false || strpos($host, '`') !== false || strpos($host, '$') !== false) {
        $flag = "flag{c0mm4nd_1nj3ct10n}";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>0xLab — Command Injection Lab</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: monospace; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; }
        header { background: #111; border-bottom: 1px solid #222; padding: 1rem 2rem; }
        header h1 { color: #22c55e; font-size: 1rem; }
        .container { max-width: 600px; margin: 3rem auto; padding: 0 1rem; }
        .card { background: #111; border: 1px solid #222; border-radius: 8px; padding: 2rem; margin-bottom: 1rem; }
        h2 { color: #22c55e; margin-bottom: 1rem; font-size: 1rem; }
        label { display: block; color: #aaa; font-size: 0.85rem; margin-bottom: 0.3rem; }
        .input-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
        input { flex: 1; padding: 0.6rem; background: #1a1a1a; border: 1px solid #333; border-radius: 4px; color: #fff; font-family: monospace; }
        button { padding: 0.6rem 1.5rem; background: #22c55e; color: #000; border: none; border-radius: 4px; font-family: monospace; font-weight: bold; cursor: pointer; white-space: nowrap; }
        .terminal { background: #000; border: 1px solid #333; border-radius: 8px; padding: 1rem; margin-top: 1rem; min-height: 100px; }
        .terminal pre { color: #22c55e; font-size: 0.8rem; white-space: pre-wrap; word-break: break-all; }
        .flag { background: #001a00; border: 1px solid #165016; color: #4ade80; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
        .hint { color: #555; font-size: 0.75rem; margin-top: 2rem; text-align: center; }
        .prompt { color: #22c55e; }
    </style>
</head>
<body>
    <header>
        <h1>// 0xLab Network Diagnostic Tool</h1>
    </header>

    <div class="container">
        <?php if ($flag): ?>
            <div class="flag">🎉 Command Injection! Flag: <strong><?= $flag ?></strong></div>
        <?php endif; ?>

        <div class="card">
            <h2>// Ping Utility</h2>
            <form method="POST">
                <label>Enter IP or Hostname to Ping</label>
                <div class="input-row">
                    <input type="text" name="host" placeholder="8.8.8.8" value="<?= htmlspecialchars($_POST['host'] ?? '') ?>" />
                    <button type="submit">Ping</button>
                </div>
            </form>

            <?php if ($output): ?>
                <div class="terminal">
                    <span class="prompt">$ ping -c 2 <?= htmlspecialchars($_POST['host'] ?? '') ?></span>
                    <pre><?= htmlspecialchars($output) ?></pre>
                </div>
            <?php endif; ?>
        </div>

        <p class="hint">Hint: The input is passed directly to the shell...<br/>Try injecting commands using ; | or `</p>
    </div>
</body>
</html>
