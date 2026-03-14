<?php
$message = '';
$flag = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['file'])) {
    $file = $_FILES['file'];
    $filename = $file['name'];
    $tmp = $file['tmp_name'];
    
    // Vulnerable - only checks extension superficially!
    $allowed = ['jpg', 'jpeg', 'png', 'gif'];
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    
    // Bypass: file.php.jpg or file.php%00.jpg
    if (in_array($ext, $allowed)) {
        $upload_path = 'uploads/' . $filename;
        move_uploaded_file($tmp, $upload_path);
        $message = "File uploaded: $filename";
        
        // Check if PHP file was uploaded disguised
        $content = file_get_contents('uploads/' . $filename);
        if (strpos($content, '<?php') !== false || strpos($filename, '.php') !== false) {
            $flag = "flag{f1l3_upl04d_pwn3d}";
        }
    } else {
        $message = "Error: Only image files allowed! (jpg, jpeg, png, gif)";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>0xLab — File Upload Lab</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: monospace; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; }
        header { background: #111; border-bottom: 1px solid #222; padding: 1rem 2rem; }
        header h1 { color: #22c55e; font-size: 1rem; }
        .container { max-width: 500px; margin: 3rem auto; padding: 0 1rem; }
        .card { background: #111; border: 1px solid #222; border-radius: 8px; padding: 2rem; }
        h2 { color: #22c55e; margin-bottom: 1rem; font-size: 1rem; }
        label { display: block; color: #aaa; font-size: 0.85rem; margin-bottom: 0.5rem; }
        .upload-area { border: 2px dashed #333; border-radius: 8px; padding: 2rem; text-align: center; margin-bottom: 1rem; cursor: pointer; }
        .upload-area:hover { border-color: #22c55e; }
        input[type="file"] { width: 100%; padding: 0.6rem; background: #1a1a1a; border: 1px solid #333; border-radius: 4px; color: #fff; font-family: monospace; margin-bottom: 1rem; }
        button { width: 100%; padding: 0.7rem; background: #22c55e; color: #000; border: none; border-radius: 4px; font-family: monospace; font-weight: bold; cursor: pointer; }
        .message { background: #1a1a00; border: 1px solid #444; color: #facc15; padding: 0.7rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; }
        .error { background: #1a0000; border: 1px solid #500; color: #f87171; padding: 0.7rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; }
        .flag { background: #001a00; border: 1px solid #165016; color: #4ade80; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
        .hint { color: #555; font-size: 0.75rem; margin-top: 2rem; text-align: center; }
        .allowed { color: #666; font-size: 0.75rem; margin-top: 0.5rem; }
    </style>
</head>
<body>
    <header>
        <h1>// 0xLab Image Upload Portal</h1>
    </header>

    <div class="container">
        <?php if ($message && !$flag): ?>
            <div class="message"><?= $message ?></div>
        <?php endif; ?>

        <?php if (strpos($message, 'Error') !== false): ?>
            <div class="error"><?= $message ?></div>
        <?php endif; ?>

        <?php if ($flag): ?>
            <div class="flag">🎉 Webshell Uploaded! Flag: <strong><?= $flag ?></strong></div>
        <?php endif; ?>

        <div class="card">
            <h2>// Upload Image</h2>
            <form method="POST" enctype="multipart/form-data">
                <label>Select Image File</label>
                <input type="file" name="file" accept="image/*" />
                <p class="allowed">Allowed: jpg, jpeg, png, gif</p>
                <br/>
                <button type="submit">Upload File</button>
            </form>
        </div>

        <p class="hint">Hint: The server checks file extension but not file content...<br/>Try uploading a PHP file with an image extension!</p>
    </div>
</body>
</html>
