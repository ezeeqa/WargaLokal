
<?php
// ==========================================
// WargaLokal - API REGISTRASI
// ==========================================

// 1. KONEKSI DATABASE DAN CORS
require_once __DIR__ . "/config.php";

// 2. HANYA IZINKAN REQUEST POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "status" => "error",
        "message" => "Gunakan metode POST untuk registrasi."
    ]);

    exit;
}

// 3. MEMBACA DATA JSON DARI REACT
$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!is_array($data)) {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Data pendaftaran tidak valid."
    ]);

    exit;
}

// 4. MENGAMBIL DATA PENDAFTARAN
$fullName = trim((string) (
    $data["fullName"] ?? $data["username"] ?? ""
));

$email = strtolower(trim((string) (
    $data["email"] ?? ""
)));

$whatsapp = trim((string) (
    $data["whatsapp"] ?? ""
));

$password = $data["password"] ?? "";

// 5. VALIDASI INPUT
if (
    $fullName === "" ||
    $email === "" ||
    $whatsapp === "" ||
    !is_string($password) ||
    $password === ""
) {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Mohon lengkapi seluruh kolom."
    ]);

    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Format email tidak valid."
    ]);

    exit;
}

if (strlen($password) < 6) {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Password minimal 6 karakter."
    ]);

    exit;
}

// 6. MEMERIKSA EMAIL ATAU USERNAME
$checkStmt = mysqli_prepare(
    $conn,
    "SELECT id_user
     FROM users
     WHERE email = ? OR username = ?
     LIMIT 1"
);

if (!$checkStmt) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "Gagal memeriksa data pengguna."
    ]);

    exit;
}

mysqli_stmt_bind_param(
    $checkStmt,
    "ss",
    $email,
    $fullName
);

mysqli_stmt_execute($checkStmt);
mysqli_stmt_store_result($checkStmt);

$alreadyExists =
    mysqli_stmt_num_rows($checkStmt) > 0;

mysqli_stmt_close($checkStmt);

if ($alreadyExists) {
    http_response_code(409);

    echo json_encode([
        "status" => "error",
        "message" => "Nama atau email sudah terdaftar."
    ]);

    exit;
}

// 7. HASH PASSWORD
$hashedPassword = password_hash(
    $password,
    PASSWORD_DEFAULT
);

// 8. MENYIMPAN PENGGUNA BARU
$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO users
        (username, email, whatsapp, password)
     VALUES (?, ?, ?, ?)"
);

if (!$stmt) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "Gagal menyiapkan registrasi."
    ]);

    exit;
}

mysqli_stmt_bind_param(
    $stmt,
    "ssss",
    $fullName,
    $email,
    $whatsapp,
    $hashedPassword
);

// 9. MENJALANKAN REGISTRASI
try {
    $success = mysqli_stmt_execute($stmt);

    if (!$success) {
        throw new Exception("Registrasi gagal.");
    }

    http_response_code(201);

    echo json_encode([
        "status" => "success",
        "message" => "Registrasi berhasil! Silakan login.",
        "user" => [
            "id_user" => mysqli_insert_id($conn),
            "username" => $fullName,
            "email" => $email
        ]
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "Gagal menyimpan akun ke database."
    ], JSON_UNESCAPED_UNICODE);
}

// 10. TUTUP KONEKSI
mysqli_stmt_close($stmt);
mysqli_close($conn);
?>
