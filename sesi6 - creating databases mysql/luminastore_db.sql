-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 18, 2026 at 03:54 PM
-- Server version: 10.11.20-MariaDB
-- PHP Version: 8.6.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `luminastore_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `order_id` int(10) UNSIGNED NOT NULL,
  `invoice_code` varchar(30) NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `product_id` int(10) UNSIGNED DEFAULT NULL,
  `selected_color` varchar(40) NOT NULL DEFAULT 'Default',
  `selected_size` varchar(30) NOT NULL DEFAULT 'Standar',
  `quantity` int(10) UNSIGNED NOT NULL,
  `shipping_cost` int(10) UNSIGNED NOT NULL DEFAULT 15000,
  `total` int(10) UNSIGNED NOT NULL,
  `payment_method` enum('COD (Bayar di Tempat)','Transfer Bank','E-Wallet','QRIS') NOT NULL,
  `status` enum('MENUNGGU_PEMBAYARAN','DIPROSES','SELESAI','DIBATALKAN') NOT NULL DEFAULT 'MENUNGGU_PEMBAYARAN',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`order_id`, `invoice_code`, `user_id`, `product_id`, `selected_color`, `selected_size`, `quantity`, `shipping_cost`, `total`, `payment_method`, `status`, `created_at`) VALUES
(1, 'INV-557619', 1, 1, 'Cream', 'M', 1, 15000, 160000, 'Transfer Bank', 'MENUNGGU_PEMBAYARAN', '2026-12-18 14:52:06'),
(2, 'INV-804122', 2, 5, 'Putih', 'Standar', 2, 15000, 285000, 'COD (Bayar di Tempat)', 'DIPROSES', '2026-12-18 14:52:06');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(10) UNSIGNED NOT NULL,
  `nama_produk` varchar(150) NOT NULL,
  `category` varchar(60) NOT NULL,
  `harga` int(10) UNSIGNED NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `image_url` varchar(500) NOT NULL,
  `stok` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `available_colors` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`available_colors`)),
  `available_sizes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`available_sizes`)),
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `nama_produk`, `category`, `harga`, `deskripsi`, `image_url`, `stok`, `available_colors`, `available_sizes`, `created_at`) VALUES
(1, 'Knit Cardigan Earth Tone', 'Apparel', 155000, 'Outer rajut ringan bernuansa hangat dengan potongan nyaman untuk aktivitas harian.', 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80', 18, '[\"Hitam\", \"Cream\", \"Coklat Tua\", \"Army Green\"]', '[\"S\", \"M\", \"L\", \"XL\"]', '2026-12-18 14:52:06'),
(2, 'Minimalist Leather Tote Bag', 'Accessories', 215000, 'Tas jinjing berkapasitas lega dengan desain minimalis untuk kebutuhan sehari-hari.', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80', 15, '[\"Hitam\", \"Coklat Tua\", \"Emas\", \"Cream\"]', '[\"All Size\"]', '2026-12-18 14:52:06'),
(3, 'Wireless Mechanical Keyboard', 'Workspace', 320000, 'Keyboard nirkabel ringkas dengan keycaps nyaman untuk mengetik kode dan dokumen.', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80', 12, '[\"Hitam\", \"Abu-Abu\", \"Putih\", \"Cream\"]', '[\"Standar\", \"Compact\"]', '2026-12-18 14:52:06'),
(5, 'Insulated Stainless Tumbler', 'Home & Living', 135000, 'Tumbler stainless steel berdinding ganda untuk menjaga suhu minuman lebih lama.', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80', 25, '[\"Cream\", \"Putih\", \"Coklat Tua\", \"Sage\"]', '[\"Standar\", \"Large\"]', '2026-12-18 14:52:06');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `nama` varchar(120) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `password`, `phone`, `address`, `created_at`) VALUES
(1, 'Lintang Cahya Maharani', 'lintang@example.com', 'hashed_pass_1', '081234567890', 'Jl. Kaliurang KM 5, Sleman, DI Yogyakarta', '2026-12-18 14:52:06'),
(2, 'Budi Santoso', 'budi@example.com', 'hashed_pass_2', '085678901234', 'Jl. Slamet Riyadi No. 45, Solo', '2026-12-18 14:52:06');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD UNIQUE KEY `invoice_code` (`invoice_code`),
  ADD KEY `fk_orders_user` (`user_id`),
  ADD KEY `fk_orders_product` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_products_category` (`category`),
  ADD KEY `idx_products_harga` (`harga`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_orders_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;


-- READ (Baca data produk)
-- Semua produk
SELECT id, nama_produk, category, harga, deskripsi, stok
FROM products
ORDER BY id ASC;

-- Filter kategori + urutkan harga (seperti toolbar di katalog)
SELECT id, nama_produk, category, harga, deskripsi, stok
FROM products
WHERE category = 'Apparel' AND stok > 0
ORDER BY harga ASC;

-- Detail 1 produk
SELECT *
FROM products
WHERE id = 1;

-- UPDATE (Ubah data produk)
UPDATE products
SET
    harga = 155000,
    stok = 18,
    deskripsi = 'Outer rajut ringan bernuansa hangat (update harga promo).'
WHERE id = 1;

-- DELETE (Hapus data produk)
DELETE FROM products
WHERE nama_produk = 'Portable Fast Powerbank';