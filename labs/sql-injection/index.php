<?php
$host = 'db';
$db = 'labdb';
$user = 'root';
$pass = 'rootpass';

mysqli_report(MYSQLI_REPORT_OFF);
$conn = new mysqli($host, $user, $pass, $db);

$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];
    
    $query = "SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result = @$conn->query($query);
    
    if ($result && $result->num_rows > 0) {
        $success = "Welcome! The flag is: flag{sql_1nj3ct10n_byp4ss}";
    } else {
        $error = "Invalid username or password!";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>0xLab — SQL Injection Lab</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: monospace; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .container { background: #111; border: 1px solid #222; border-radius: 8px; padding: 2rem; width: 100%; max-width: 400px; }
        h1 { color: #22c55e; margin-bottom: 0.5rem; font-size: 1.2rem; }
        p { color: #666; font-size: 0.85rem; margin-bottom: 1.5rem; }
        label { display: block; color: #aaa; font-size: 0.85rem; margin-bottom: 0.3rem; }
        input { width: 100%; padding: 0.6rem; background: #1a1a1a; border: 1px solid #333; border-radius: 4px; color: #fff; font-family: monospace; margin-bottom: 1rem; }
        button { width: 100%; padding: 0.7rem; background: #22c55e; color: #000; border: none; border-radius: 4px; font-family: monospace; font-weight: bold; cursor: pointer; }
        button:hover { background: #16a34a; }
        .error { background: #1a0000; border: 1px solid #500; color: #f87171; padding: 0.7rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; }
        .success { background: #001a00; border: 1px solid #165016; color: #4ade80; padding: 0.7rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; }
        .hint { margin-top: 1rem; color: #555; font-size: 0.75rem; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>// Admin Login Panel</h1>
        <p>Enter your credentials to access the admin panel.</p>
        
        <?php if ($error): ?>
            <div class="error"><?= $error ?></div>
        <?php endif; ?>
        
        <?php if ($success): ?>
            <div class="success"><?= $success ?></div>
        <?php endif; ?>
        
        <form method="POST">
            <label>Username</label>
            <input type="text" name="username" placeholder="admin" autocomplete="off" />
            <label>Password</label>
            <input type="password" name="password" placeholder="••••••••" />
            <button type="submit">$ login</button>
        </form>
        
        <p class="hint">Hint: Try to think like a hacker</p>
    </div>
</body>
</html>
