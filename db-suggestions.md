# Adatbázis struktúra módosítás javaslatok

<!-- ez a fájl egy nem kötelező feladat része -->

## citites
id - unsigned (ennyi városnál nagy jelentősége nincs, de a max így kitolható) + autoincrement

name - ha nem szükséges a varchar 255, akkor kevesebb is oké lehet (talán kevesebb memória sql oldalon futásidőben)

region - index hozzáadása (gyorsabb where + group by)


## maximum_temperatures, minimum_temperatures, precipitation
Az adatok könnyebb lekérdezéséhez én inkább egy táblát használnék a 3 helyett. Hiszen minden napra van minden adatunk.. Ha valamelyik napra nem lenne például csapadék, akkor az 1 táblában null -ként szerepelhetne. Így viszont kimaradna egy dátum és emiatt full outer join-t kellene használni (ami ugye mysql-ben nincs, helyette viszont nagy union kellene, ami azért nem annyira hatékony memória szempontjából)

Még talán egy view is segíthetne, bár lehet nem lenne nagy performance improvement

--

city_id - cities id alapján (például unsigned) + foreign key hozzáadása

city_id + date - primary key hozzáadása

date - inkább date -et használnék (úgyis mindenhol formázva van), de bigint helyett mondjuk int -t (biztos nem kerül bele akkora szám) + index hozzáadása



```
13
9.4
14.6
15.5
```

átlag: 13.125

adatbázis szerint kerekítve 2 tizedesjegyre: 13.12 (FLOAT)

helyes kerekítéssel 13.13 lenne

ez az eltérés a float miatt van, a DECIMAL megoldaná