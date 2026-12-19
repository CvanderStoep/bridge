# Bridge speeltafel

**Bieden en afspelen volgens Berry5 voor Clubspelers.**

Een interactieve bridgetafel in de browser. Je biedt als Zuid met de computer als partner, en Oost en West bieden en verdedigen ook met de Berry5-afspraken. Als Noord-Zuid het contract krijgen, speel je het daarna af als leider.

🔗 **Speeltafel:** https://cvanderstoep.github.io/bridge/speeltafel/
🔗 **Systeemkaart:** https://cvanderstoep.github.io/bridge/systeemkaart/

## Wat kun je ermee?

- **Bieden** met een biedcomputer volgens *Berry5 voor Clubspelers*. Klik op een bod in de biedstrook voor de uitleg; met **Hint** zie je wat de computer zou bieden.
- **Afspelen** als leider, met Noord als dummy, slag voor slag, met terugnemen.
- **Spelnummers**: elk spel heeft een nummer, zodat je het opnieuw kunt spelen of aan iemand anders kunt geven.
- **Eigen spel invoeren**: alleen de NZ-handen of alle vier de handen in PBN.
- **Double-dummy-tabel** na het spelen: wat zat erin voor Noord-Zuid.
- **Systeemkaart** met alle afspraken die de biedcomputer speelt.

De coach werkt overal. Op claude.ai gebruikt hij Claude en kun je ook vrije vragen stellen. Op deze GitHub-pagina of lokaal rekent de coach alles in je browser uit: de tips en besprekingen komen dan uit de biedregels, de telling van slagen en verliezers, de kansensimulatie en een double-dummy-controle van elke gespeelde kaart.

## Opbouw

- `speeltafel/index.html`: de hele speeltafel in één bestand (HTML, CSS en JavaScript, geen externe afhankelijkheden).
- `systeemkaart/index.html`: de systeemkaart.
- `index.html`: stuurt door naar de speeltafel.

Bron van het biedsysteem: *Berry5 voor Clubspelers* (Gerrit de Wit, 2017).


## Copyright

© 2026 Carlo van der Stoep. Alle rechten voorbehouden. De code en inhoud mogen niet worden gekopieerd of hergebruikt zonder toestemming; zie [LICENSE](LICENSE).
