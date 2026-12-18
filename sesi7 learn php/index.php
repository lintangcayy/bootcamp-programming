<?php
session_start();

$categories = ['Apparel', 'Accessories', 'Workspace', 'Electronics', 'Home & Living'];

$errors = $_SESSION['errors'] ?? [
    'nama'      => '',
    'kategori'  => '',
    'harga'     => '',
    'stok'      => '',
    'deskripsi' => '',
];

$form = $_SESSION['form'] ?? [
    'nama'      => '',
    'kategori'  => 'Apparel',
    'harga'     => '',
    'stok'      => '10',
    'deskripsi' => '',
];

$result = $_SESSION['result'] ?? null;

unset($_SESSION['errors'], $_SESSION['form'], $_SESSION['result']);
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LuminaStore — Form Produk PHP</title>
  <style>
    :root {
      --bg-canvas: #f7f4ee;
      --surface: #ffffff;
      --ink: #2b1824;
      --muted: #6c5b63;
      --line: #e6dfd6;
      --plum: #2c1623;
      --plum-hover: #3e2032;
      --amber: #b48a5a;
      --amber-soft: #f6eadf;
      --err-bg: #fdf2f2;
      --err-border: #dc2626;
      --err-text: #b91c1c;
      --ok-bg: #f3f7f2;
      --ok-border: #4d7c5a;
      --ok-text: #2f553a;
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg-canvas);
      color: var(--ink);
      min-height: 100vh;
    }

    .topbar {
      background: var(--surface);
      border-bottom: 1px solid var(--line);
      padding: 16px 24px;
    }

    .topbar-inner {
      max-width: 820px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      font-weight: 800;
      font-size: 1.3rem;
      letter-spacing: -0.025em;
      color: var(--plum);
      line-height: 1;
    }

    .brand-logo {
      flex-shrink: 0;
      display: block;
    }

    .brand-accent {
      color: var(--amber);
    }

    .container {
      max-width: 820px;
      margin: 28px auto 48px;
      padding: 0 16px;
      display: grid;
      gap: 20px;
    }

    .header-block {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 24px 28px;
    }

    .kicker {
      display: inline-block;
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--amber);
      background: var(--amber-soft);
      border: 1px solid #ead3be;
      padding: 4px 12px;
      border-radius: 999px;
      margin-bottom: 10px;
    }

    h1 {
      margin: 0 0 6px;
      font-size: 1.75rem;
      color: var(--plum);
      letter-spacing: -0.02em;
    }

    .subtitle {
      margin: 0;
      color: var(--muted);
      font-size: 0.95rem;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 24px 28px;
      box-shadow: 0 6px 20px rgba(44, 22, 35, 0.04);
    }

    .grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    @media (max-width: 600px) {
      .grid-2 { grid-template-columns: 1fr; }
    }

    .field { margin-bottom: 14px; }
    label {
      display: block;
      font-weight: 600;
      font-size: 0.9rem;
      margin-bottom: 6px;
      color: var(--plum);
    }

    input, select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #d7cec3;
      border-radius: 10px;
      font-size: 0.95rem;
      font-family: inherit;
      background: #fcfbfa;
      color: var(--ink);
      transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      background: #fff;
      border-color: var(--amber);
      box-shadow: 0 0 0 3px rgba(180, 138, 90, 0.18);
    }

    .is-invalid {
      border-color: var(--err-border) !important;
      background: var(--err-bg) !important;
    }

    .field-error {
      margin-top: 6px;
      color: var(--err-text);
      font-size: 0.84rem;
      font-weight: 600;
    }

    .actions {
      display: flex;
      gap: 10px;
      margin-top: 8px;
    }

    button {
      border: 0;
      border-radius: 10px;
      padding: 11px 18px;
      font-weight: 600;
      cursor: pointer;
      font-size: 0.95rem;
    }

    .btn-primary {
      background: var(--plum);
      color: #fff;
    }

    .btn-primary:hover { background: var(--plum-hover); }

    .btn-ghost {
      background: var(--bg-canvas);
      color: var(--plum);
      border: 1px solid var(--line);
    }

    .preview-banner {
      background: var(--ok-bg);
      border: 1px solid var(--ok-border);
      color: var(--ok-text);
      padding: 12px 14px;
      border-radius: 10px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 12px;
    }

    .badge {
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .badge-premium { background: var(--amber-soft); color: #8a4b16; border: 1px solid #e4c4a4; }
    .badge-mid { background: #efe8f2; color: var(--plum); border: 1px solid #d5c7dc; }
    .badge-low { background: #e6f0e8; color: #2b5537; border: 1px solid #bdd6c3; }
    .badge-cat { background: var(--bg-canvas); color: var(--muted); border: 1px solid var(--line); }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin: 14px 0;
    }

    @media (max-width: 600px) {
      .stats { grid-template-columns: 1fr; }
    }

    .stat {
      border: 1px solid var(--line);
      border-top: 3px solid var(--amber);
      border-radius: 12px;
      padding: 12px;
      background: #fcfaf7;
    }
    .stat:first-child { border-top-color: var(--plum); }
    .stat small { color: var(--muted); display: block; }
    .stat strong { font-size: 1.05rem; color: var(--plum); }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <svg class="brand-logo" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
          <path d="M9.5 8.5V7a4.5 4.5 0 0 1 9 0v1.5" fill="none" stroke="#2c1623" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="4.5" y="8.5" width="19" height="16.5" rx="3.2" fill="#2c1623"/>
          <path d="M14 20.6l-3.4-3.1a2.3 2.3 0 0 1 3.2-3.3l.2.2.2-.2a2.3 2.3 0 0 1 3.2 3.3L14 20.6z" fill="#ffffff"/>
        </svg>
        <span>Lumina<span class="brand-accent">Store</span></span>
      </div>
    </div>
  </header>

  <div class="container">
    <section class="header-block">
      <div class="kicker">Manajemen Katalog</div>
      <h1>Tambah Produk Baru</h1>
    </section>

    <div class="card">
      <form method="POST" action="proses.php" novalidate>
        <div class="field">
          <label for="nama">Nama Produk</label>
          <input
            type="text"
            id="nama"
            name="nama"
            placeholder="Contoh: Knit Cardigan Earth Tone"
            value="<?= htmlspecialchars($form['nama']) ?>"
            class="<?= $errors['nama'] !== '' ? 'is-invalid' : '' ?>"
          >
          <?php if ($errors['nama'] !== ''): ?>
            <div class="field-error"><?= htmlspecialchars($errors['nama']) ?></div>
          <?php endif; ?>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="kategori">Kategori</label>
            <select
              id="kategori"
              name="kategori"
              class="<?= $errors['kategori'] !== '' ? 'is-invalid' : '' ?>"
            >
              <?php foreach ($categories as $cat): ?>
                <option value="<?= htmlspecialchars($cat) ?>" <?= $form['kategori'] === $cat ? 'selected' : '' ?>>
                  <?= htmlspecialchars($cat) ?>
                </option>
              <?php endforeach; ?>
            </select>
            <?php if ($errors['kategori'] !== ''): ?>
              <div class="field-error"><?= htmlspecialchars($errors['kategori']) ?></div>
            <?php endif; ?>
          </div>

          <div class="field">
            <label for="stok">Stok</label>
            <input
              type="number"
              id="stok"
              name="stok"
              min="0"
              value="<?= htmlspecialchars($form['stok']) ?>"
              class="<?= $errors['stok'] !== '' ? 'is-invalid' : '' ?>"
            >
            <?php if ($errors['stok'] !== ''): ?>
              <div class="field-error"><?= htmlspecialchars($errors['stok']) ?></div>
            <?php endif; ?>
          </div>
        </div>

        <div class="field">
          <label for="harga">Harga (Rp)</label>
          <input
            type="number"
            id="harga"
            name="harga"
            min="1"
            placeholder="Contoh: 145000"
            value="<?= htmlspecialchars($form['harga']) ?>"
            class="<?= $errors['harga'] !== '' ? 'is-invalid' : '' ?>"
          >
          <?php if ($errors['harga'] !== ''): ?>
            <div class="field-error"><?= htmlspecialchars($errors['harga']) ?></div>
          <?php endif; ?>
        </div>

        <div class="field">
          <label for="deskripsi">Deskripsi Produk</label>
          <textarea
            id="deskripsi"
            name="deskripsi"
            rows="4"
            placeholder="Tulis deskripsi produk minimal 10 karakter..."
            class="<?= $errors['deskripsi'] !== '' ? 'is-invalid' : '' ?>"
          ><?= htmlspecialchars($form['deskripsi']) ?></textarea>
          <?php if ($errors['deskripsi'] !== ''): ?>
            <div class="field-error"><?= htmlspecialchars($errors['deskripsi']) ?></div>
          <?php endif; ?>
        </div>

        <div class="actions">
          <button type="submit" class="btn-primary">Simpan Produk</button>
          <button type="reset" class="btn-ghost">Reset</button>
        </div>
      </form>
    </div>

    <?php if ($result !== null): ?>
      <div class="card">
        <div class="preview-banner">Data lolos validasi dan siap diproses ke database.</div>
        <div class="meta-row">
          <h2 style="margin:0; font-size:1.2rem; color:var(--plum);"><?= htmlspecialchars($result['nama']) ?></h2>
          <span class="badge <?= htmlspecialchars($result['badge_class']) ?>">
            Segmen <?= htmlspecialchars($result['tier']) ?>
          </span>
          <span class="badge badge-cat">
            <?= htmlspecialchars($result['kategori']) ?>
          </span>
        </div>

        <div class="stats">
          <div class="stat">
            <small>Harga Dasar</small>
            <strong>Rp <?= number_format($result['harga'], 0, ',', '.') ?></strong>
          </div>
          <div class="stat">
            <small>Estimasi + PPN 11%</small>
            <strong>Rp <?= number_format($result['total_satuan'], 0, ',', '.') ?></strong>
          </div>
          <div class="stat">
            <small>Total Nilai Stok (<?= (int)$result['stok'] ?> unit)</small>
            <strong>Rp <?= number_format($result['nilai_stok'], 0, ',', '.') ?></strong>
          </div>
        </div>

        <p style="margin:0; color:var(--muted); line-height:1.6;">
          <?= nl2br(htmlspecialchars($result['deskripsi'])) ?>
        </p>
      </div>
    <?php endif; ?>
  </div>
</body>
</html>