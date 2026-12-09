<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Poligon błędów try/catch — TSiAI L14</title>
</head>
<body>
  <h1>Poligon 3 błędów PHP 8 + mysqli (Ćw. 2)</h1>
<?php
try {
    $conn = mysqli_connect("localhost", "root", "", "sklep_4ti"); // Błąd 1
    mysqli_set_charset($conn, "utf8mb4");
    $res = mysqli_query($conn, "SELECT id, nazwa, cena FROM produkt"); // Błąd 2
    while ($w = mysqli_fetch_assoc($res)) {
        echo "<p>" . htmlspecialchars($w['Nazwa']) . "</p>"; // Błąd 3
    }
    mysqli_close($conn);
} catch (mysqli_sql_exception $e) {
    echo "<p style='color:red'>Złapany wyjątek SQL: " . htmlspecialchars($e->getMessage()) . "</p>";
}
?>
</body>
</html>
