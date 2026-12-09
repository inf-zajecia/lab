<?php
// Ćwiczenie naprawcze TSiAI L40: brak box-sizing, INSERT pod SELECT i brak ?? w $_GET
$conn = mysqli_connect("localhost", "root", "", "sklep_4tia");
mysqli_set_charset($conn, "utf8mb4");
?>
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Wadliwy formularz — napraw 3 błędy</title>
  <style>
    .kolumna { width: 50%; padding: 20px; border: 4px solid #334155; float: left; }
  </style>
</head>
<body>
  <div class="kolumna">
    <form method="GET">
      <input type="text" name="q" value="<?php echo $_GET['q']; ?>">
      <button type="submit">Szukaj</button>
    </form>
    <table>
      <?php
      $res = mysqli_query($conn, "SELECT id, nazwa, cena FROM produkty");
      while ($r = mysqli_fetch_assoc($res)) {
          echo "<tr><td>{$r['nazwa']}</td><td>{$r['cena']}</td></tr>";
      }
      ?>
    </table>
  </div>
  <div class="kolumna">
    <form method="POST">
      <input type="text" name="nowy" required>
      <button type="submit" name="dodaj">Dodaj produkt</button>
    </form>
    <?php
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['dodaj'])) {
        $n = trim($_POST['nowy'] ?? '');
        $st = mysqli_prepare($conn, "INSERT INTO produkty (kategoria_id, nazwa, cena, stan_magazynowy) VALUES (1, ?, 99.00, 5)");
        mysqli_stmt_bind_param($st, "s", $n);
        mysqli_stmt_execute($st);
    }
    mysqli_close($conn);
    ?>
  </div>
</body>
</html>
