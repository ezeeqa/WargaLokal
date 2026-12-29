
<?php
// ==========================================
// WargaLokal - API LOGIN
// ==========================================

// 1. KONEKSI DATABASE DAN PENGATURAN CORS
// CORS sudah diatur di config.php
require_once __DIR__ . "/config.php";

// 2. HANYA IZINKAN REQUEST POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "status" => "error",
        "message" => "Gunakan metode POST untuk login"
    ]);

    exit();
}

// 3. PERIKSA KONEKSI DATABASE
if (!isset($conn) || !$conn) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "Koneksi database tidak tersedia"
    ]);

    exit();
}

// 4. MEMBACA DATA JSON DARI REACT
$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!is_array($data)) {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Data JSON tidak valid atau tidak diterima"
    ]);

    exit();
}

// 5. VALIDASI EMAIL DAN PASSWORD
$email = trim($data["email"] ?? "");
$password = $data["password"] ?? "";

if (!is_string($password) || $email === "" || $password === "") {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Email dan password wajib diisi"
    ]);

    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Format email tidak valid"
    ]);

    exit();
}

// 6. CARI PENGGUNA DI DATABASE
$stmt = mysqli_prepare(
    $conn,
    "SELECT id_user, username, email, password, whatsapp
     FROM users
     WHERE email = ?
     LIMIT 1"
);

if (!$stmt) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "Gagal menyiapkan proses login"
    ]);

    exit();
}

mysqli_stmt_bind_param($stmt, "s", $email);

if (!mysqli_stmt_execute($stmt)) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "Gagal memproses login"
    ]);

    mysqli_stmt_close($stmt);
    exit();
}

mysqli_stmt_bind_result(
    $stmt,
    $idUser,
    $username,
    $userEmail,
    $hashedPassword,
    $whatsapp
);

$userFound = mysqli_stmt_fetch($stmt);

mysqli_stmt_close($stmt);

// 7. VERIFIKASI EMAIL DAN PASSWORD
if (
    !$userFound ||
    !password_verify($password, $hashedPassword)
) {
    http_response_code(401);

    echo json_encode([
        "status" => "error",
        "message" => "Email atau password salah"
    ]);

    exit();
}

// 8. PERIKSA KELENGKAPAN PROFIL UMKM
$profileComplete = false;

$usahaStmt = mysqli_prepare(
    $conn,
    "SELECT nama_usaha, jenis_usaha, posisi
     FROM usaha
     WHERE id_user = ?
     LIMIT 1"
);

if ($usahaStmt) {
    mysqli_stmt_bind_param(
        $usahaStmt,
        "i",
        $idUser
    );

    if (mysqli_stmt_execute($usahaStmt)) {
        mysqli_stmt_bind_result(
            $usahaStmt,
            $namaUsaha,
            $jenisUsaha,
            $posisi
        );

        if (mysqli_stmt_fetch($usahaStmt)) {
            $profileComplete =
                trim((string) $namaUsaha) !== "" &&
                trim((string) $jenisUsaha) !== "" &&
                trim((string) $posisi) !== "";
        }
    }

    mysqli_stmt_close($usahaStmt);
}

// 9. KIRIM HASIL LOGIN KE REACT
http_response_code(200);

echo json_encode([
    "status" => "success",
    "message" => "Login berhasil",
    "profileComplete" => $profileComplete,
    "user" => [
        "id_user" => (int) $idUser,
        "username" => $username,
        "email" => $userEmail,
        "whatsapp" => $whatsapp
    ]
], JSON_UNESCAPED_UNICODE);

// 10. TUTUP KONEKSI DATABASE
mysqli_close($conn);
?>
