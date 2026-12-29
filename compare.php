
<?php
require_once __DIR__ . "/config.php";

// Daftar faktor yang digunakan WargaLokal
$factorColumns = [
    "OV" => ["column" => "ov_score", "name" => "Organizational Values"],
    "LI" => ["column" => "li_score", "name" => "Leadership and Innovation"],
    "IR" => ["column" => "ir_score", "name" => "Institutional Resources"],
    "EP" => ["column" => "ep_score", "name" => "Economic Performance"],
    "OS" => ["column" => "os_score", "name" => "Operational Stability"],
    "QW" => ["column" => "qw_score", "name" => "Quality of Work"]
];

// Ambil kategori dari frontend
$kategori = trim($_GET["kategori"] ?? "umkm");

// UMKM Nasional berarti semua kategori
$isNational = (
    $kategori === "" ||
    strtolower($kategori) === "umkm" ||
    strtolower($kategori) === "nasional"
);

// Susun query rata-rata
$query = "
    SELECT
        COUNT(*) AS jumlah_asesmen,
        AVG(a.total_score) AS avg_total,
        AVG(a.ov_score) AS avg_ov,
        AVG(a.li_score) AS avg_li,
        AVG(a.ir_score) AS avg_ir,
        AVG(a.ep_score) AS avg_ep,
        AVG(a.os_score) AS avg_os,
        AVG(a.qw_score) AS avg_qw
    FROM asesmen a
    INNER JOIN usaha u ON a.id_user = u.id_user
";

if (!$isNational) {
    $query .= " WHERE u.kategori = ?";
}

$stmt = mysqli_prepare($conn, $query);

if (!$stmt) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Gagal menyiapkan query."
    ]);
    exit;
}

if (!$isNational) {
    mysqli_stmt_bind_param($stmt, "s", $kategori);
}

if (!mysqli_stmt_execute($stmt)) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Gagal mengambil data industri."
    ]);
    mysqli_stmt_close($stmt);
    exit;
}

$result = mysqli_stmt_get_result($stmt);
$row = mysqli_fetch_assoc($result);

$jumlah = (int) ($row["jumlah_asesmen"] ?? 0);

if ($jumlah === 0) {
    echo json_encode([
        "status" => "success",
        "kategori" => $isNational ? "UMKM Nasional" : $kategori,
        "jumlah_asesmen" => 0,
        "avg_total_score" => null,
        "factors" => [],
        "message" => "Belum ada data asesmen untuk kategori ini."
    ]);

    mysqli_stmt_close($stmt);
    mysqli_close($conn);
    exit;
}

$averageKeys = [
    "OV" => "avg_ov",
    "LI" => "avg_li",
    "IR" => "avg_ir",
    "EP" => "avg_ep",
    "OS" => "avg_os",
    "QW" => "avg_qw"
];

$factors = [];

foreach ($factorColumns as $code => $factor) {
    $key = $averageKeys[$code];
    $value = $row[$key] ?? null;

    if ($value !== null) {
        $factors[] = [
            "code" => $code,
            "name" => $factor["name"],
            "score" => round((float) $value, 2)
        ];
    }
}

echo json_encode([
    "status" => "success",
    "kategori" => $isNational ? "UMKM Nasional" : $kategori,
    "jumlah_asesmen" => $jumlah,
    "avg_total_score" => $row["avg_total"] !== null
        ? round((float) $row["avg_total"], 2)
        : null,
    "factors" => $factors
]);

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>
