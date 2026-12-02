<?php
// Hapus file aset Vite lama (nama file mengandung hash yang berubah tiap
// build) yang sudah tidak dirujuk public/build/manifest.json.
//
// Dijalankan SETELAH scp public/build (lihat deploy.yml), supaya tidak
// ada jendela downtime: selama upload, file lama masih melayani halaman
// yang di-cache browser; baru setelah aset baru lengkap, file yatim
// dibersihkan.
//
// Pemakaian di server:
//   cd ~/website-sekolah && ea-php84 scripts/prune-build-assets.php
//
// Exit 1 bila manifest.json tidak ditemukan / tidak valid — lebih baik
// gagal berisik daripada diam-diam menghapus file yang salah.

$manifestPath = __DIR__ . '/../public/build/manifest.json';
if (! file_exists($manifestPath)) {
    fwrite(STDERR, "manifest.json tidak ditemukan: $manifestPath\n");
    exit(1);
}

$manifest = json_decode(file_get_contents($manifestPath), true);
if (! is_array($manifest)) {
    fwrite(STDERR, "manifest.json tidak valid (bukan JSON object).\n");
    exit(1);
}

// Kumpulkan SEMUA string dari manifest (file, css, assets, src, ...).
// Nilai "src" (mis. resources/js/app.jsx) tidak ada di public/build,
// jadi aman ikut terkumpul — hanya dipakai sebagai daftar keep.
$keep = [];
$collect = function ($value) use (&$keep, &$collect) {
    if (is_string($value)) {
        $keep[$value] = true;
        return;
    }
    if (is_array($value)) {
        foreach ($value as $item) {
            $collect($item);
        }
    }
};
foreach ($manifest as $entry) {
    $collect($entry);
}

$buildDir = __DIR__ . '/../public/build';
$pruned = 0;

// Guard: bila manifest kosong/tanpa entri (build gagal/parsial), $keep
// kosong dan loop di bawah akan menghapus SEMUA aset — batalkan saja.
if (empty($keep)) {
    fwrite(STDERR, "manifest.json kosong/tidak ada entri — batalkan prune.\n");
    exit(1);
}

$iterator = new RecursiveIteratorIterator(
    new RecursiveDirectoryIterator($buildDir, FilesystemIterator::SKIP_DOTS)
);
foreach ($iterator as $file) {
    if (! $file->isFile()) {
        continue;
    }
    $relative = substr($file->getPathname(), strlen($buildDir) + 1);
    if ($relative === 'manifest.json') {
        continue;
    }
    if (! isset($keep[$relative])) {
        unlink($file->getPathname());
        echo "pruned: {$relative}\n";
        $pruned++;
    }
}

echo "Prune selesai: {$pruned} file dihapus.\n";
