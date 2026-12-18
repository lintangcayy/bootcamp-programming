<?php
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.php');
    exit;
}

$categories = ['Apparel', 'Accessories', 'Workspace', 'Electronics', 'Home & Living'];

// 1. Deklarasi variabel & ambil input
$form = [
    'nama'      => trim($_POST['nama'] ?? ''),
    'kategori'  => trim($_POST['kategori'] ?? 'Apparel'),
    'harga'     => trim($_POST['harga'] ?? ''),
    'stok'      => trim($_POST['stok'] ?? ''),
    'deskripsi' => trim($_POST['deskripsi'] ?? ''),
];

$errors = [
    'nama'      => '',
    'kategori'  => '',
    'harga'     => '',
    'stok'      => '',
    'deskripsi' => '',
];

// 2. Validasi input kosong & tipe data
if ($form['nama'] === '') {
    $errors['nama'] = 'Nama produk tidak boleh kosong.';
} elseif (mb_strlen($form['nama']) < 3) {
    $errors['nama'] = 'Nama produk minimal 3 karakter.';
}

if (!in_array($form['kategori'], $categories, true)) {
    $errors['kategori'] = 'Kategori tidak valid.';
}

if ($form['harga'] === '') {
    $errors['harga'] = 'Harga tidak boleh kosong.';
} elseif (!is_numeric($form['harga']) || (float)$form['harga'] <= 0) {
    $errors['harga'] = 'Harga harus berupa angka lebih dari 0.';
}

if ($form['stok'] === '') {
    $errors['stok'] = 'Stok tidak boleh kosong.';
} elseif (filter_var($form['stok'], FILTER_VALIDATE_INT) === false || (int)$form['stok'] < 0) {
    $errors['stok'] = 'Stok harus berupa bilangan bulat 0 atau lebih.';
}

if ($form['deskripsi'] === '') {
    $errors['deskripsi'] = 'Deskripsi tidak boleh kosong.';
} elseif (mb_strlen($form['deskripsi']) < 10) {
    $errors['deskripsi'] = 'Deskripsi minimal 10 karakter.';
}

// Cek apakah ada error
$hasError = false;
foreach ($errors as $msg) {
    if ($msg !== '') {
        $hasError = true;
        break;
    }
}

$_SESSION['form'] = $form;

if ($hasError) {
    $_SESSION['errors'] = $errors;
    header('Location: index.php');
    exit;
}

// 3. Operator aritmatika & percabangan if-else
$hargaInt     = (int)$form['harga'];
$stokInt      = (int)$form['stok'];
$ppn          = (int)round($hargaInt * 0.11);
$totalSatuan  = $hargaInt + $ppn;
$nilaiStok    = $hargaInt * $stokInt;

if ($hargaInt >= 300000) {
    $tier = 'Premium';
    $badgeClass = 'badge-premium';
} elseif ($hargaInt >= 150000) {
    $tier = 'Menengah';
    $badgeClass = 'badge-mid';
} else {
    $tier = 'Terjangkau';
    $badgeClass = 'badge-low';
}

$_SESSION['result'] = [
    'nama'         => $form['nama'],
    'kategori'     => $form['kategori'],
    'harga'        => $hargaInt,
    'stok'         => $stokInt,
    'ppn'          => $ppn,
    'total_satuan' => $totalSatuan,
    'nilai_stok'   => $nilaiStok,
    'tier'         => $tier,
    'badge_class'  => $badgeClass,
    'deskripsi'    => $form['deskripsi'],
];

header('Location: index.php');
exit;