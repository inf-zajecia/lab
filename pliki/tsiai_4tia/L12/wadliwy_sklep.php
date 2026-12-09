<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Wadliwy Sklep PHP 8 — Debugowanie TSiAI L12</title>
</head>
<body>
  <h1>Wadliwy sklep (Ćw. 1 — znajdź i napraw 6 błędów)</h1>
  <form method="GET">
    <input type="text" name="szukaj" placeholder="Nazwa produktu">
    <button type="submit">Szukaj</button>
  </form>
<?php
// BŁĄD 1-6 ukryte celowo do diagnostyki na bazie sklep_4tia:
$conn = mysqli_connect("localhost", "root", "", "sklep4tia");

if ($_GET['szukaj'] != '') {
    $st = mysqli_prepare($conn, "SELECT nazwa, cena FROM produkty WHERE nazwa LIKE ?");
    mysqli_stmt_bind_param($st, "sd", $_GET['szukaj']);
    mysqli_stmt_execute($st);
    $res = mysqli_stmt_get_result($st);
    while ($r = mysqli_fetch_assoc($res)) {
        echo "<p>Znaleziono: " . htmlspecialchars($r['nazwa']) . " — " . $r['cena'] . " zł</p>";
    }
}

mysqli_close($conn);

$lista = mysqli_query($conn, "SELECT id, nazwa, cena FROM produkty");
while ($w = mysqli_fetch_assoc($lista)) {
    echo "<p>" . $w['Nazwa'] . "</p>";
}
?>
</body>
</html>
