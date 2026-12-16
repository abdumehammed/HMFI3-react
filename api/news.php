<?php
header('Content-Type: application/json; charset=utf-8');

// Set HMFI_ADMIN_PASS env var OR create public/api/config.php (gitignored) on your server.
$configFile = __DIR__ . '/config.php';
$config = file_exists($configFile) ? require $configFile : [];
$ADMIN_PASSWORD = getenv('HMFI_ADMIN_PASS') ?: ($config['admin_password'] ?? '');

$dataFile = __DIR__ . '/news-data.json';
$uploadDir = dirname(__DIR__) . '/uploads/news';

if (!file_exists($dataFile)) {
    $seed = [
        [
            'id' => 'hmfi-digital-core-banking-2026',
            'date' => '2026-12-01',
            'image' => '/data1/images/hmfi_cover_page.webp',
            'category' => [
                'en' => 'Institution News',
                'am' => 'የተቋሙ ዜና',
                'ao' => 'Oduu Dhaabbataa',
                'hr' => 'ዚታእሲስ ዋሪ',
            ],
            'title' => [
                'en' => 'Harar Microfinance Expands Modern Core Banking & Multilingual Digital Services',
                'am' => 'ሐረር ብድርና ቁጠባ ተቋም ዘመናዊ የኮር-ባንኪንግ እና የብዙ ቋንቋ ዲጂታል አገልግሎቶችን አስፋፋ',
                'ao' => 'Dhaabbanni Liqii fi Qusannaa Harar Tajaajila Baankii Ammayyaa fi Afaanota Hedduu Babal’ise',
                'hr' => 'ዚሀረሪ ሊቂህ ዋ ቂኒ-ቂኒ ታእሲስ ዘማኒያ ኮር-ባንኪንግ ዋ ዲጂታል ኢባሮታቹው አዝጋጋሀ',
            ],
            'summary' => [
                'en' => 'Harar Microfinance Institution S.C. continues to modernize its services across all 4 branches, making financial information accessible in English, Amharic, Afaan Oromo, and Harari.',
                'am' => 'ሐረር ብድርና ቁጠባ ተቋም አ.ማ በአራቱም ቅርንጫፎቹ አገልግሎቱን በማዘመን መረጃዎችን በአማርኛ፣ በአፋን ኦሮሞ፣ በሐረሪ እና በእንግሊዝኛ ተደራሽ አድርጓል።',
                'ao' => 'Dhaabbanni Liqii fi Qusannaa Harar S.C. dameewwan isaa afran keessatti tajaajila ammayyeessuu itti fufuun odeeffannoo Afaan Oromoo, Amaariffaa, Hararii fi Ingiliffaan dhiheesse.',
                'hr' => 'ዚሀረሪ ሊቂህ ዋ ቂኒ-ቂኒ ታእሲስ አ.ማ 4 አዘላች ኡስጡቤ ኢባሮትዞው መዘማኒቤ ሐረሪ ሲናን፣ አማርኛ፣ አፋን ኦሮሞ ዋ እንግሊዝኛቤ ቀረበ፡፡',
            ],
            'content' => [
                'en' => [
                    'Harar Microfinance Institution S.C. is committed to serving micro and small enterprises across Harari Regional State with speed, transparency, and modern banking tools.',
                    'Clients can now explore over 21 loan products, 4 savings programs, and Sharia-compliant Islamic financing options in four languages directly on our digital platform.',
                ],
            ],
        ],
    ];
    file_put_contents($dataFile, json_encode($seed, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

function readPosts($file) {
    $raw = file_get_contents($file);
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function writePosts($file, $posts) {
    return file_put_contents($file, json_encode(array_values($posts), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    echo json_encode(['posts' => readPosts($dataFile)], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

if ($ADMIN_PASSWORD === '') {
    http_response_code(500);
    echo json_encode(['error' => 'Admin password is not configured on the server.']);
    exit;
}

$password = $_POST['password'] ?? '';
if (!hash_equals($ADMIN_PASSWORD, $password)) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid admin password']);
    exit;
}

$action = $_POST['action'] ?? 'create';

if ($action === 'auth') {
    echo json_encode(['ok' => true]);
    exit;
}

if ($action === 'delete') {
    $id = $_POST['id'] ?? '';
    $posts = readPosts($dataFile);
    $filtered = array_filter($posts, function ($p) use ($id) {
        return ($p['id'] ?? '') !== $id;
    });
    if (!writePosts($dataFile, $filtered)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save posts']);
        exit;
    }
    echo json_encode(['ok' => true, 'posts' => array_values($filtered)], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($action === 'create') {
    $titleEn = trim($_POST['title_en'] ?? '');
    if ($titleEn === '') {
        http_response_code(400);
        echo json_encode(['error' => 'English title is required']);
        exit;
    }

    $imagePath = '/data1/images/hmfi_cover_page.webp';
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $tmpName = $_FILES['image']['tmp_name'];
        $origName = $_FILES['image']['name'];
        $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
        $allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

        if (!in_array($ext, $allowed, true)) {
            http_response_code(400);
            echo json_encode(['error' => 'Unsupported image type. Use JPG, PNG, WebP, or GIF.']);
            exit;
        }

        if ($_FILES['image']['size'] > 5 * 1024 * 1024) {
            http_response_code(400);
            echo json_encode(['error' => 'Image must be smaller than 5 MB']);
            exit;
        }

        if (@getimagesize($tmpName) === false) {
            http_response_code(400);
            echo json_encode(['error' => 'Uploaded file is not a valid image']);
            exit;
        }

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        $safeName = date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
        $dest = $uploadDir . '/' . $safeName;
        if (!move_uploaded_file($tmpName, $dest)) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to save uploaded image']);
            exit;
        }
        $imagePath = '/uploads/news/' . $safeName;
    }

    $splitParagraphs = function ($text) {
        $lines = preg_split('/\r?\n\s*\r?\n|\r?\n/', trim($text ?? ''));
        return array_values(array_filter(array_map('trim', $lines), function ($l) {
            return $l !== '';
        }));
    };

    $newPost = [
        'id' => 'post-' . date('YmdHis') . '-' . bin2hex(random_bytes(3)),
        'date' => trim($_POST['date'] ?? '') ?: date('Y-m-d'),
        'image' => $imagePath,
        'category' => array_filter([
            'en' => trim($_POST['category_en'] ?? 'News'),
            'am' => trim($_POST['category_am'] ?? ''),
            'ao' => trim($_POST['category_ao'] ?? ''),
            'hr' => trim($_POST['category_hr'] ?? ''),
        ], fn($v) => $v !== ''),
        'title' => array_filter([
            'en' => $titleEn,
            'am' => trim($_POST['title_am'] ?? ''),
            'ao' => trim($_POST['title_ao'] ?? ''),
            'hr' => trim($_POST['title_hr'] ?? ''),
        ], fn($v) => $v !== ''),
        'summary' => array_filter([
            'en' => trim($_POST['summary_en'] ?? ''),
            'am' => trim($_POST['summary_am'] ?? ''),
            'ao' => trim($_POST['summary_ao'] ?? ''),
            'hr' => trim($_POST['summary_hr'] ?? ''),
        ], fn($v) => $v !== ''),
        'content' => array_filter([
            'en' => $splitParagraphs($_POST['content_en'] ?? ''),
            'am' => $splitParagraphs($_POST['content_am'] ?? ''),
            'ao' => $splitParagraphs($_POST['content_ao'] ?? ''),
            'hr' => $splitParagraphs($_POST['content_hr'] ?? ''),
        ], fn($v) => !empty($v)),
    ];

    $posts = readPosts($dataFile);
    array_unshift($posts, $newPost);

    if (!writePosts($dataFile, $posts)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to write news data']);
        exit;
    }

    echo json_encode(['ok' => true, 'post' => $newPost, 'posts' => $posts], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(400);
echo json_encode(['error' => 'Unknown action']);
