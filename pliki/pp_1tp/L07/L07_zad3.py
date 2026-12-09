# Ćw. 7.3 — Wykryj i napraw 3 ciche błędy logiczne
ile = 0
while True:
    suma = 0
    x = int(input("Liczba (0 kończy): "))
    if x < 0:
        continue
    if x == 0:
        break
    suma += x
    ile += 1
print("Średnia:", suma / ile)
