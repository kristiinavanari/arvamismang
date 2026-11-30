# Projekti tööreeglid

## Issue'd ja vastuvõtukriteeriumid
- Enne funktsiooni või vea parandamist loo GitHubi issue, mis kirjeldab kasutaja vajadust ja oodatud tulemust.
- Lisa issue'sse kontrollitavad vastuvõtukriteeriumid. Need peavad ütlema, mida kasutaja saab teha ja milline tulemus peab nähtav olema.
- Seo töö haru ja commit issue numbriga.

## Pealkirjad ja veateated
- Kirjuta issue'de ja pull request'ide pealkirjad Connextra vormis: `As a <kasutaja>, I want <eesmärk>, so that <kasu>`.
- Kasuta veateadetes sama põhimõtet: ütle, kelle tegevus ebaõnnestus, mida ta teha püüdis ja kuidas edasi minna. Näiteks: `Sinu arvamus ei sobinud vahemikku 1–20. Sisesta selles vahemikus täisarv.`
- Hoia teated selged ja kasutajale suunatud; ära näita tehnilist jälge.

## Duplikaatide kontroll
- Otsi enne uue issue loomist avatud ja suletud issue'dest sama probleemi või funktsiooni.
- Kui sobiv issue on olemas, lisa sellele täpsustus ja kasuta selle numbrit; ära loo duplikaati.

## Tööharud ja ühendamine
- Tee iga issue jaoks eraldi tööharu `main`-harust, näiteks `feature/12-valitav-vahemik` või `fix/15-skoori-viga`.
- Hoia muudatused issue ulatuses ning ära tee tööd otse `main`-harus.
- Näita tulemust ja oota kasutaja kinnitust enne ühendamist.
- Pärast kinnitust ühenda tööharu `main`-harusse ühe commit'ina, push'i muudatused GitHubi, sulge seotud issue ning kustuta tööharu.
- Kui kinnitust pole saadud, jäta muudatused tööharusse ja ära ühenda neid `main`-harusse.

## Hobiprojektid
- Kasuta samu issue, vastuvõtukriteeriumide, duplikaatide, harude ja kinnitamise põhimõtteid ka oma hobiprojektides.
