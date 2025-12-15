-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 15, 2025 at 06:48 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `siakad3ti`
--

-- --------------------------------------------------------

--
-- Table structure for table `absensi`
--

CREATE TABLE `absensi` (
  `id` int(11) NOT NULL,
  `pertemuan_ke` int(11) DEFAULT NULL,
  `tanggal` date DEFAULT NULL,
  `mahasiswa_nim` varchar(15) DEFAULT NULL,
  `mata_kuliah_id` int(11) DEFAULT NULL,
  `status` enum('hadir','ijin','sakit','alpha') DEFAULT 'alpha'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `dosen`
--

CREATE TABLE `dosen` (
  `nidn` varchar(20) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `bidang_keahlian` varchar(100) DEFAULT NULL,
  `prodi_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `dosen`
--

INSERT INTO `dosen` (`nidn`, `user_id`, `nama`, `bidang_keahlian`, `prodi_id`) VALUES
('0006116304', 3, 'Dra. Normalina Napitupulu M.Sc', 'Algoritma & Sistem Komputer', 1),
('0010037104', 4, 'Dr. Syahriol Sitorus S.Si., M.IT.', 'Sistem Basis Data', 2),
('0015037310', 2, 'Asima Manurung S.Si., M.Si.', 'Matematika Komputasi', 1),
('0104079201', 8, 'Yan Batara Putra Siringoringo M.Si', 'Statistika Terapan', 4),
('0119098902', 9, 'Dr. Niskarto Zendrato S.Kom., M.Kom', 'Ilmu Komputer & Algoritma', 5),
('0320069004', 5, 'Yudhistira Adhitya Pratama, S.Kom., M.Kom.', 'Web & Jaringan Komputer', 1),
('199212272024061001', 6, 'Reza Taqyuddin M.Kom', 'Multimedia & Teknologi Informasi', 1),
('199608172024061002', 7, 'Rendra Mahardika M.Kom', 'Mobile Computing', 3);

-- --------------------------------------------------------

--
-- Table structure for table `khs`
--

CREATE TABLE `khs` (
  `id` int(11) NOT NULL,
  `mahasiswa_nim` varchar(15) DEFAULT NULL,
  `semester` int(11) DEFAULT NULL,
  `ipk` decimal(3,2) DEFAULT NULL,
  `ips` decimal(3,2) DEFAULT NULL,
  `total_sks` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `krs`
--

CREATE TABLE `krs` (
  `id` int(11) NOT NULL,
  `mahasiswa_nim` varchar(15) DEFAULT NULL,
  `semester` int(11) DEFAULT NULL,
  `tahun_akademik` varchar(9) DEFAULT NULL,
  `status` enum('draft','diajukan','disetujui','ditolak') DEFAULT 'draft'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `krs_detail`
--

CREATE TABLE `krs_detail` (
  `id` int(11) NOT NULL,
  `krs_id` int(11) DEFAULT NULL,
  `mata_kuliah_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kurikulum`
--

CREATE TABLE `kurikulum` (
  `id` int(11) NOT NULL,
  `prodi_id` int(11) DEFAULT NULL,
  `mata_kuliah_id` int(11) DEFAULT NULL,
  `semester` int(11) DEFAULT NULL,
  `tahun_kurikulum` year(4) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `mahasiswa`
--

CREATE TABLE `mahasiswa` (
  `nim` varchar(15) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `nama` varchar(100) NOT NULL,
  `alamat` text DEFAULT NULL,
  `telepon` varchar(15) DEFAULT NULL,
  `orang_tua_id` int(11) DEFAULT NULL,
  `prodi_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mahasiswa`
--

INSERT INTO `mahasiswa` (`nim`, `user_id`, `nama`, `alamat`, `telepon`, `orang_tua_id`, `prodi_id`) VALUES
('22051001', 10, 'Andi Pratama', 'Jl. Dr. Mansyur No. 12', '082211112222', 1, 1),
('22051002', 11, 'Budi Santoso', 'Jl. Jamin Ginting No. 88', '082233334444', NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `mata_kuliah`
--

CREATE TABLE `mata_kuliah` (
  `id` int(11) NOT NULL,
  `kode_mk` varchar(10) DEFAULT NULL,
  `nama_mk` varchar(100) DEFAULT NULL,
  `sks` int(11) DEFAULT NULL,
  `semester` int(11) DEFAULT NULL,
  `prodi_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mata_kuliah`
--

INSERT INTO `mata_kuliah` (`id`, `kode_mk`, `nama_mk`, `sks`, `semester`, `prodi_id`) VALUES
(1, 'TIF2019', 'Pemrograman Web I', 1, 3, 1),
(2, 'TIF2019P', 'Praktikum Pemrograman Web I', 2, 3, 1),
(3, 'TIF2018P', 'Praktikum Pemrograman Mobile', 2, 3, 1),
(4, 'TIF2013', 'Struktur Data dan Algoritma', 2, 3, 1),
(5, 'TIF2014', 'Sistem Basis Data', 2, 3, 1),
(6, 'TIF2014P', 'Praktikum Sistem Basis Data', 2, 3, 1),
(7, 'TIF2016', 'Pengantar Sistem Operasi', 2, 3, 1),
(8, 'TIF2015', 'Multimedia II', 1, 3, 1),
(9, 'TIF2015P', 'Praktikum Multimedia II', 2, 3, 1),
(10, 'TIF2017', 'Jaringan Komputer', 2, 3, 1),
(11, 'TIF2017P', 'Praktikum Jaringan Komputer', 2, 3, 1),
(12, 'TIF2012', 'Aljabar Linier', 2, 3, 1),
(13, 'TIK1101', 'Logika Matematika', 2, 1, 1),
(14, 'TIK1102', 'Dasar - Dasar Pemrograman', 2, 1, 1),
(15, 'TIK1103', 'Praktikum Dasar - Dasar Pemrograman', 2, 1, 1),
(16, 'TIK1104', 'Otomatisasi Perkantoran', 1, 1, 1),
(17, 'TIK1105', 'Praktikum Otomatisasi Perkantoran', 2, 1, 1),
(18, 'TIK1106', 'Pengantar Teknologi Informasi', 2, 1, 1),
(19, 'TIK1107', 'Praktikum Pengantar Teknologi Informasi', 2, 1, 1),
(20, 'USU1001', 'Manajemen Bisnis', 3, 1, 1),
(21, 'USU1101', 'Pendidikan Agama Islam', 2, 1, 1),
(22, 'USU1102', 'Pendidikan Agama Protestan', 2, 1, 1),
(23, 'USU1103', 'Pendidikan Agama Katolik', 2, 1, 1),
(24, 'USU1105', 'Pendidikan Agama Budha', 2, 1, 1),
(25, 'USU1106', 'Pendidikan Agama Konghucu', 2, 1, 1),
(26, 'USU1109', 'Pendidikan Pancasila', 2, 1, 1),
(27, 'TIF2018', 'Pemrograman Mobile', 1, 3, 1),
(28, 'TIF3029', 'Sistem Pendukung Keputusan', 1, 5, 1),
(29, 'TIF3029P', 'Praktikum Sistem Pendukung Keputusan', 1, 5, 1),
(30, 'TIF3030', 'Manajemen Sistem Basis Data', 1, 5, 1),
(31, 'TIF3030P', 'Praktikum Manajemen Sistem Basis Data', 2, 5, 1),
(32, 'TIF3031', 'Pemrograman Visual', 1, 5, 1),
(33, 'TIF3031P', 'Praktikum Pemrograman Visual', 2, 5, 1),
(34, 'TIF3032', 'Rekayasa Perangkat Lunak', 2, 5, 1),
(35, 'TIF3033', 'Teknik Penulisan Karya Ilmiah', 1, 5, 1),
(36, 'TIF3033P', 'Praktikum Teknik Penulisan Karya Ilmiah', 1, 5, 1),
(37, 'TIF3034', 'Praktek Kerja Lapangan', 2, 5, 1),
(38, 'TIF3035', 'Manajemen Proyek IT', 1, 5, 1),
(39, 'TIF3035P', 'Praktikum Manajemen Proyek IT', 1, 5, 1),
(40, 'TIF3036', 'Sistem Informasi Geografis', 1, 5, 1),
(41, 'TIF3036P', 'Praktikum Sistem Informasi Geografis', 2, 5, 1),
(42, 'TIF3037', 'E-Application', 1, 5, 1),
(43, 'TIF3037P', 'Praktikum E-Application', 2, 5, 1),
(44, 'TIF3040', 'Tugas Akhir', 4, 6, 1);

-- --------------------------------------------------------

--
-- Table structure for table `nilai`
--

CREATE TABLE `nilai` (
  `id` int(11) NOT NULL,
  `mahasiswa_nim` varchar(15) DEFAULT NULL,
  `mata_kuliah_id` int(11) DEFAULT NULL,
  `jenis_nilai` enum('tugas','quiz','uts','uas','proyek') DEFAULT NULL,
  `nilai` decimal(5,2) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orang_tua`
--

CREATE TABLE `orang_tua` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `telepon` varchar(15) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `alamat` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orang_tua`
--

INSERT INTO `orang_tua` (`id`, `user_id`, `nama`, `telepon`, `email`, `alamat`) VALUES
(1, 12, 'Bapak Wijaya', '081299887766', 'pak.wijaya@gmail.com', 'Jl. Setia Budi No. 45 Medan');

-- --------------------------------------------------------

--
-- Table structure for table `prestasi`
--

CREATE TABLE `prestasi` (
  `id` int(11) NOT NULL,
  `mahasiswa_nim` varchar(15) DEFAULT NULL,
  `jenis_prestasi` varchar(100) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `tingkat` enum('lokal','regional','nasional','internasional') DEFAULT NULL,
  `tanggal` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prodi`
--

CREATE TABLE `prodi` (
  `id` int(11) NOT NULL,
  `kode_prodi` varchar(10) DEFAULT NULL,
  `nama_prodi` varchar(100) DEFAULT NULL,
  `kaprodi` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prodi`
--

INSERT INTO `prodi` (`id`, `kode_prodi`, `nama_prodi`, `kaprodi`) VALUES
(1, 'TI-D3', 'D3 Teknik Informatika', 'Dra. Normalina Napitupulu M.Sc'),
(2, 'MAT-S1', 'S1 Matematika', 'Kaprodi Matematika'),
(3, 'TI-S1', 'S1 Teknologi Informasi', 'Kaprodi TI Fasilkom'),
(4, 'STAT-D3', 'D3 Statistika', 'Kaprodi Statistika'),
(5, 'ILKOM-S1', 'S1 Ilmu Komputer', 'Kaprodi Ilkom');

-- --------------------------------------------------------

--
-- Table structure for table `submission_tugas`
--

CREATE TABLE `submission_tugas` (
  `id` int(11) NOT NULL,
  `tugas_id` int(11) DEFAULT NULL,
  `mahasiswa_nim` varchar(15) DEFAULT NULL,
  `file_path` varchar(255) DEFAULT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `nilai` decimal(5,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tugas`
--

CREATE TABLE `tugas` (
  `id` int(11) NOT NULL,
  `judul` varchar(200) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `deadline` datetime DEFAULT NULL,
  `mata_kuliah_id` int(11) DEFAULT NULL,
  `dosen_nidn` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('prodi','dosen','mahasiswa','orang_tua') NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`, `email`, `created_at`) VALUES
(1, 'admin_ti', '123456', 'prodi', 'prodi.ti@usu.ac.id', '2025-12-14 17:53:58'),
(2, 'dosen_asima', '123456', 'dosen', 'asima1@usu.ac.id', '2025-12-14 17:53:58'),
(3, 'dosen_normalina', '123456', 'dosen', 'normalina@usu.ac.id', '2025-12-14 17:53:58'),
(4, 'dosen_syahriol', '123456', 'dosen', 'syahriol@usu.ac.id', '2025-12-14 17:53:58'),
(5, 'dosen_yudhistira', '123456', 'dosen', 'yudhistira.adhitya@usu.ac.id', '2025-12-14 17:53:58'),
(6, 'dosen_reza', '123456', 'dosen', 'rezataqyuddin@usu.ac.id', '2025-12-14 17:53:58'),
(7, 'dosen_rendra', '123456', 'dosen', 'rendramahardika@usu.ac.id', '2025-12-14 17:53:58'),
(8, 'dosen_yan', '123456', 'dosen', 'yan.batara@usu.ac.id', '2025-12-14 17:53:58'),
(9, 'dosen_niskarto', '123456', 'dosen', 'niskarto@usu.ac.id', '2025-12-14 17:53:58'),
(10, 'mhs_andi', '123456', 'mahasiswa', 'andi@mhs.usu.ac.id', '2025-12-15 05:21:58'),
(11, 'mhs_budi', '123456', 'mahasiswa', 'budi@mhs.usu.ac.id', '2025-12-15 05:21:58'),
(12, 'ortu_andi', '123456', 'orang_tua', 'pak.wijaya@gmail.com', '2025-12-15 05:21:58');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `absensi`
--
ALTER TABLE `absensi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mahasiswa_nim` (`mahasiswa_nim`),
  ADD KEY `mata_kuliah_id` (`mata_kuliah_id`);

--
-- Indexes for table `dosen`
--
ALTER TABLE `dosen`
  ADD PRIMARY KEY (`nidn`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `prodi_id` (`prodi_id`);

--
-- Indexes for table `khs`
--
ALTER TABLE `khs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mahasiswa_nim` (`mahasiswa_nim`);

--
-- Indexes for table `krs`
--
ALTER TABLE `krs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mahasiswa_nim` (`mahasiswa_nim`);

--
-- Indexes for table `krs_detail`
--
ALTER TABLE `krs_detail`
  ADD PRIMARY KEY (`id`),
  ADD KEY `krs_id` (`krs_id`),
  ADD KEY `mata_kuliah_id` (`mata_kuliah_id`);

--
-- Indexes for table `kurikulum`
--
ALTER TABLE `kurikulum`
  ADD PRIMARY KEY (`id`),
  ADD KEY `prodi_id` (`prodi_id`),
  ADD KEY `mata_kuliah_id` (`mata_kuliah_id`);

--
-- Indexes for table `mahasiswa`
--
ALTER TABLE `mahasiswa`
  ADD PRIMARY KEY (`nim`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `prodi_id` (`prodi_id`),
  ADD KEY `orang_tua_id` (`orang_tua_id`);

--
-- Indexes for table `mata_kuliah`
--
ALTER TABLE `mata_kuliah`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kode_mk` (`kode_mk`),
  ADD KEY `prodi_id` (`prodi_id`);

--
-- Indexes for table `nilai`
--
ALTER TABLE `nilai`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mahasiswa_nim` (`mahasiswa_nim`),
  ADD KEY `mata_kuliah_id` (`mata_kuliah_id`);

--
-- Indexes for table `orang_tua`
--
ALTER TABLE `orang_tua`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `prestasi`
--
ALTER TABLE `prestasi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mahasiswa_nim` (`mahasiswa_nim`);

--
-- Indexes for table `prodi`
--
ALTER TABLE `prodi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kode_prodi` (`kode_prodi`);

--
-- Indexes for table `submission_tugas`
--
ALTER TABLE `submission_tugas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tugas_id` (`tugas_id`),
  ADD KEY `mahasiswa_nim` (`mahasiswa_nim`);

--
-- Indexes for table `tugas`
--
ALTER TABLE `tugas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mata_kuliah_id` (`mata_kuliah_id`),
  ADD KEY `dosen_nidn` (`dosen_nidn`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `absensi`
--
ALTER TABLE `absensi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `khs`
--
ALTER TABLE `khs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `krs`
--
ALTER TABLE `krs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `krs_detail`
--
ALTER TABLE `krs_detail`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `kurikulum`
--
ALTER TABLE `kurikulum`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `mata_kuliah`
--
ALTER TABLE `mata_kuliah`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=45;

--
-- AUTO_INCREMENT for table `nilai`
--
ALTER TABLE `nilai`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orang_tua`
--
ALTER TABLE `orang_tua`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `prestasi`
--
ALTER TABLE `prestasi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prodi`
--
ALTER TABLE `prodi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `submission_tugas`
--
ALTER TABLE `submission_tugas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `tugas`
--
ALTER TABLE `tugas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `absensi`
--
ALTER TABLE `absensi`
  ADD CONSTRAINT `absensi_ibfk_1` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa` (`nim`) ON DELETE CASCADE,
  ADD CONSTRAINT `absensi_ibfk_2` FOREIGN KEY (`mata_kuliah_id`) REFERENCES `mata_kuliah` (`id`);

--
-- Constraints for table `dosen`
--
ALTER TABLE `dosen`
  ADD CONSTRAINT `dosen_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dosen_ibfk_2` FOREIGN KEY (`prodi_id`) REFERENCES `prodi` (`id`);

--
-- Constraints for table `khs`
--
ALTER TABLE `khs`
  ADD CONSTRAINT `khs_ibfk_1` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa` (`nim`) ON DELETE CASCADE;

--
-- Constraints for table `krs`
--
ALTER TABLE `krs`
  ADD CONSTRAINT `krs_ibfk_1` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa` (`nim`) ON DELETE CASCADE;

--
-- Constraints for table `krs_detail`
--
ALTER TABLE `krs_detail`
  ADD CONSTRAINT `krs_detail_ibfk_1` FOREIGN KEY (`krs_id`) REFERENCES `krs` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `krs_detail_ibfk_2` FOREIGN KEY (`mata_kuliah_id`) REFERENCES `mata_kuliah` (`id`);

--
-- Constraints for table `kurikulum`
--
ALTER TABLE `kurikulum`
  ADD CONSTRAINT `kurikulum_ibfk_1` FOREIGN KEY (`prodi_id`) REFERENCES `prodi` (`id`),
  ADD CONSTRAINT `kurikulum_ibfk_2` FOREIGN KEY (`mata_kuliah_id`) REFERENCES `mata_kuliah` (`id`);

--
-- Constraints for table `mahasiswa`
--
ALTER TABLE `mahasiswa`
  ADD CONSTRAINT `mahasiswa_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `mahasiswa_ibfk_2` FOREIGN KEY (`prodi_id`) REFERENCES `prodi` (`id`),
  ADD CONSTRAINT `mahasiswa_ibfk_3` FOREIGN KEY (`orang_tua_id`) REFERENCES `orang_tua` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `mata_kuliah`
--
ALTER TABLE `mata_kuliah`
  ADD CONSTRAINT `mata_kuliah_ibfk_1` FOREIGN KEY (`prodi_id`) REFERENCES `prodi` (`id`);

--
-- Constraints for table `nilai`
--
ALTER TABLE `nilai`
  ADD CONSTRAINT `nilai_ibfk_1` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa` (`nim`) ON DELETE CASCADE,
  ADD CONSTRAINT `nilai_ibfk_2` FOREIGN KEY (`mata_kuliah_id`) REFERENCES `mata_kuliah` (`id`);

--
-- Constraints for table `orang_tua`
--
ALTER TABLE `orang_tua`
  ADD CONSTRAINT `orang_tua_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `prestasi`
--
ALTER TABLE `prestasi`
  ADD CONSTRAINT `prestasi_ibfk_1` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa` (`nim`) ON DELETE CASCADE;

--
-- Constraints for table `submission_tugas`
--
ALTER TABLE `submission_tugas`
  ADD CONSTRAINT `submission_tugas_ibfk_1` FOREIGN KEY (`tugas_id`) REFERENCES `tugas` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `submission_tugas_ibfk_2` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa` (`nim`);

--
-- Constraints for table `tugas`
--
ALTER TABLE `tugas`
  ADD CONSTRAINT `tugas_ibfk_1` FOREIGN KEY (`mata_kuliah_id`) REFERENCES `mata_kuliah` (`id`),
  ADD CONSTRAINT `tugas_ibfk_2` FOREIGN KEY (`dosen_nidn`) REFERENCES `dosen` (`nidn`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
