<?php
// WargaLokal - konfigurasi database dan CORS.
// Isi variabel DB_* pada environment hosting, atau ganti nilai fallback
// di bawah ini secara lokal. Jangan commit kredensial database ke GitHub.

$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "https://wargalokal.lovestoblog.com"
];

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";
if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: " . $origin);
    header("Vary: Origin");
}
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if (($_SERVER["REQUEST_METHOD"] ?? "GET") === "OPTIONS") {
    http_response_code(204);
    exit;
}

$host = getenv("DB_HOST") ?: "localhost";
$user = getenv("DB_USER") ?: "YOUR_DATABASE_USERNAME";
$pass = getenv("DB_PASSWORD") ?: "YOUR_DATABASE_PASSWORD";
$db   = getenv("DB_NAME") ?: "YOUR_DATABASE_NAME";
$port = (int) (getenv("DB_PORT") ?: 3306);

try {
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
    $conn = mysqli_connect($host, $user, $pass, $db, $port);
    mysqli_set_charset($conn, "utf8mb4");
} catch (mysqli_sql_exception $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Koneksi database gagal. Periksa konfigurasi database."
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
?>
