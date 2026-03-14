<?php
session_start();

$message = '';
$flag = '';

// Initialize balance
if (!isset($_SESSION['balance'])) {
    $_SESSION['balance'] = 1000;
    $_SESSION['username'] = 'victim_user';
}

// Handle transfer
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['amount']) && isset($_POST['to'])) {
    $amount = (int)$_POST['amount'];
    $to = $_POST['to'];
    
    // Vulnerable - no CSRF token check!
    if ($amount > 0 && $amount <= $_SESSION['balance']) {
        $_SESSION['balance'] -= $amount;
        $message = "Transferred $$amount to $to successfully!";
        
        if ($to === 'attacker' && $amount >= 500) {
            $flag = "flag{csrf_t0k3n_byp4ss}";
        }
    } else {
        $message = "Insufficient balance or invalid amount!";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>0xLab — CSRF Lab</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: monospace; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; }
        header { background: #111; border-bottom: 1px solid #222; padding: 1rem 2rem; display: flex; align-items: center; justify-content: space-between; }
        header h1 { color: #22c55e; font-size: 1rem; }
        .balance { color: #facc15; font-weight: bold; }
        .container { max-width: 500px; margin: 3rem auto; padding: 0 1rem; }
        .card { background: #111; border: 1px solid #222; border-radius: 8px; padding: 2rem; margin-bottom: 1rem; }
        h2 { color: #22c55e; margin-bottom: 1rem; font-size: 1rem; }
        label { display: block; color: #aaa; font-size: 0.85rem; margin-bottom: 0.3rem; }
        input { width: 100%; padding: 0.6rem; background: #1a1a1a; border: 1px solid #333; border-radius: 4px; color: #fff; font-family: monospace; margin-bottom: 1rem; }
        button { width: 100%; padding: 0.7rem; background: #22c55e; color: #000; border: none; border-radius: 4px; font-family: monospace; font-weight: bold; cursor: pointer; }
        .message { background: #1a1a00; border: 1px solid #444; color: #facc15; padding: 0.7rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; }
        .flag { background: #001a00; border: 1px solid #165016; color: #4ade80; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
        .hint { color: #555; font-size: 0.75rem; margin-top: 2rem; text-align: center; }
        .info { background: #0a0a1a; border: 1px solid #223; color: #818cf8; padding: 0.7rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; }
    </style>
</head>
<body>
    <header>
        <h1>// 0xLab Bank</h1>
        <span class="balance">Balance: $<?= $_SESSION['balance'] ?></span>
    </header>

    <div class="container">
        <div class="info">
            Logged in as: <strong><?= $_SESSION['username'] ?></strong>
        </div>

        <?php if ($message): ?>
            <div class="message"><?= $message ?></div>
        <?php endif; ?>

        <?php if ($flag): ?>
            <div class="flag">🎉 CSRF Exploited! Flag: <strong><?= $flag ?></strong></div>
        <?php endif; ?>

        <div class="card">
            <h2>// Transfer Funds</h2>
            <form method="POST">
                <label>Transfer To</label>
                <input type="text" name="to" placeholder="recipient username" />
                <label>Amount ($)</label>
                <input type="number" name="amount" placeholder="100" min="1" />
                <button type="submit">Transfer Funds</button>
            </form>
        </div>

        <p class="hint">Hint: This form has no CSRF token. Can you forge a request?<br/>Try transferring $500+ to 'attacker'</p>
    </div>
</body>
</html>
