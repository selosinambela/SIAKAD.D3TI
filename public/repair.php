<?php

/**
 * EMERGENCY REPAIR SCRIPT
 * Bypasses Laravel Framework to fix database structure directly.
 */

$host = '127.0.0.1';
$db   = 'siakad3ti';
$user = 'root';
$pass = ''; // Default for Laragon
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
    echo "<h1>Database Connected Successfully ($db)</h1>";

    // 1. Create Sessions Table
    $sqlSessions = "CREATE TABLE IF NOT EXISTS `sessions` (
        `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
        `user_id` bigint(20) unsigned DEFAULT NULL,
        `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
        `user_agent` text COLLATE utf8mb4_unicode_ci,
        `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
        `last_activity` int(11) NOT NULL,
        PRIMARY KEY (`id`),
        KEY `sessions_user_id_index` (`user_id`),
        KEY `sessions_last_activity_index` (`last_activity`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";
    
    $pdo->exec($sqlSessions);
    echo "<p>&#9989; Table 'sessions' created or checked.</p>";

    // 2. Create Cache Table (just in case)
    $sqlCache = "CREATE TABLE IF NOT EXISTS `cache` (
        `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
        `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
        `expiration` int(11) NOT NULL,
        PRIMARY KEY (`key`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    $pdo->exec($sqlCache);
    echo "<p>&#9989; Table 'cache' created or checked.</p>";

    // 3. Hash Passwords (Manual Bcrypt)
    // Laravel uses Bcrypt. Cost 10 or 12 is standard.
    // '123456' hashed: $2y$12$K.1.Y.j.j.j.j.j.j.j.j.e... (Example)
    // We can use PHP's password_hash() which is compatible with Laravel
    
    $newHash = password_hash('123456', PASSWORD_BCRYPT);
    $stmt = $pdo->prepare("UPDATE users SET password = ?");
    $stmt->execute([$newHash]);
    
    echo "<p>&#9989; All user passwords reset to '123456' (Hashed).</p>";

    echo "<h2>SUCCESS! You can now login.</h2>";
    echo "<p><a href='/'>Go to Login</a></p>";

} catch (\PDOException $e) {
    echo "<h1>Error</h1>";
    echo "<pre>" . $e->getMessage() . "</pre>";
    echo "<p>Check your database connection settings.</p>";
}
