# J.A.R.V.I.S. PWA — wersja 0.1.0

## Publikacja bez instalowania programów na komputerze
1. Rozpakuj ZIP.
2. Utwórz repozytorium na GitHub i wgraj zawartość folderu (nie sam folder nadrzędny).
3. W Vercel wybierz **Add New → Project**, zaimportuj repozytorium i kliknij **Deploy**. Dla statycznej strony nie trzeba ustawiać komendy build ani katalogu output.
4. Otwórz otrzymany adres HTTPS w Chrome lub Edge.
5. W menu przeglądarki wybierz **Zainstaluj J.A.R.V.I.S.** lub **Zainstaluj tę witrynę jako aplikację**.

## Co działa
- Interfejs HUD, zegar, czat demonstracyjny.
- Rozpoznawanie mowy w przeglądarkach obsługujących Web Speech API (wymaga zgody na mikrofon).
- Odczytywanie odpowiedzi przez syntezę mowy.
- Manifest PWA i service worker do cache'owania podstawowego interfejsu.

## Ograniczenia prototypu
- Nie ma jeszcze prawdziwego modelu AI, kont użytkowników ani pamięci w chmurze.
- Rozpoznawanie mowy zależy od przeglądarki i może korzystać z usług rozpoznawania dostawcy przeglądarki.
- Service worker i instalacja PWA wymagają HTTPS (localhost jest wyjątkiem).
- Nie wpisuj kluczy API ani haseł do frontendu. Integrację AI dodamy przez bezpieczny backend.

## Prywatność
To prototyp bez backendu. Wiadomości pozostają w bieżącej karcie i nie są synchronizowane między urządzeniami.
