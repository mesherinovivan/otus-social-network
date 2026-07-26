### Без индексов поиск по префиксу
 
**План запроса**
```
Sort  (cost=30173.70..30173.70 rows=1 width=202) (actual time=58.685..60.888 rows=7 loops=1)
  Sort Key: user_id
  Sort Method: quicksort  Memory: 26kB
  ->  Gather  (cost=1000.00..30173.69 rows=1 width=202) (actual time=56.156..60.826 rows=7 loops=1)
        Workers Planned: 2
        Workers Launched: 2
        ->  Parallel Seq Scan on profiles  (cost=0.00..29173.59 rows=1 width=202) (actual time=52.465..54.869 rows=2 loops=3)
              Filter: (((first_name)::text ~~ 'Ярослава%'::text) AND ((last_name)::text ~~ 'Филиппова%'::text))
              Rows Removed by Filter: 333309
Planning Time: 0.365 ms
Execution Time: 60.952 ms
```
**Отчет по тестированию** в директории "Нагрузочное без индекса" 

### Btree индексы 

```sql
CREATE INDEX idx_person_firstname_prefix
    ON profiles (first_name);

CREATE INDEX idx_person_last_name_prefix
    ON profiles (last_name);
```

**План запроса** - Индексы не подхватываются потому что поиск по подстроке like prefix%
```
Sort  (cost=30173.70..30173.70 rows=1 width=202) (actual time=68.411..71.964 rows=7 loops=1)
  Sort Key: user_id
  Sort Method: quicksort  Memory: 26kB
  ->  Gather  (cost=1000.00..30173.69 rows=1 width=202) (actual time=61.916..71.911 rows=7 loops=1)
        Workers Planned: 2
        Workers Launched: 2
        ->  Parallel Seq Scan on profiles  (cost=0.00..29173.59 rows=1 width=202) (actual time=58.365..64.672 rows=2 loops=3)
              Filter: (((first_name)::text ~~ 'Ярослава%'::text) AND ((last_name)::text ~~ 'Филиппова%'::text))
              Rows Removed by Filter: 333309
Planning Time: 0.678 ms
Execution Time: 72.044 ms
```

**Отчет по тестированию** в директории "Нагрузочное btree индекс"

### Gin индексы

```sql
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX idx_person_firstname_trgm
  ON profiles USING gin (first_name gin_trgm_ops);

CREATE INDEX idx_person_secondname_trgm
  ON profiles USING gin (last_name gin_trgm_ops);
```

**План запроса** - индексы отработали, но больше подходят для паттерна like %abc% (полнотекстовый поиск)
````
Sort  (cost=303.90..303.91 rows=1 width=202) (actual time=7.514..7.541 rows=7 loops=1)
  Sort Key: user_id
  Sort Method: quicksort  Memory: 26kB
  ->  Bitmap Heap Scan on profiles  (cost=299.88..303.89 rows=1 width=202) (actual time=7.367..7.488 rows=7 loops=1)
        Recheck Cond: (((last_name)::text ~~ 'Филиппова%'::text) AND ((first_name)::text ~~ 'Ярослава%'::text))
        Heap Blocks: exact=7
        ->  BitmapAnd  (cost=299.88..299.88 rows=1 width=0) (actual time=7.309..7.317 rows=0 loops=1)
              ->  Bitmap Index Scan on idx_person_secondname_trgm  (cost=0.00..119.70 rows=62 width=0) (actual time=2.021..2.022 rows=2151 loops=1)
                    Index Cond: ((last_name)::text ~~ 'Филиппова%'::text)
              ->  Bitmap Index Scan on idx_person_firstname_trgm  (cost=0.00..179.92 rows=2508 width=0) (actual time=5.246..5.247 rows=1931 loops=1)
                    Index Cond: ((first_name)::text ~~ 'Ярослава%'::text)
Planning Time: 0.650 ms
Execution Time: 7.764 ms
````

**Отчет по тестированию** в директории "Нагрузочное gin index"


### B-tree с text_pattern_ops

```sql
CREATE INDEX idx_profiles_last_name_prefix
      ON profiles (last_name text_pattern_ops);

CREATE INDEX idx_profiles_first_name_prefix
  ON profiles (first_name text_pattern_ops);
```

**План запроса** - индексы отработали, хорошо работают поиском по префиксу like "prefix%"
```
Sort  (cost=8.46..8.47 rows=1 width=202) (actual time=0.649..0.662 rows=7 loops=1)
  Sort Key: user_id
  Sort Method: quicksort  Memory: 26kB
  ->  Index Scan using idx_profiles_last_name_prefix on profiles  (cost=0.42..8.45 rows=1 width=202) (actual time=0.166..0.624 rows=7 loops=1)
        Index Cond: (((last_name)::text ~>=~ 'Филиппова'::text) AND ((last_name)::text ~<~ 'Филипповб'::text))
        Filter: (((first_name)::text ~~ 'Ярослава%'::text) AND ((last_name)::text ~~ 'Филиппова%'::text))
        Rows Removed by Filter: 2144
Planning Time: 0.978 ms
Execution Time: 0.703 ms
```
Можно еще добавить составной индекс по двум полям, будет еще быстрее

**Отчет по тестированию** в директории "Нагрузочное btree индекс с text_pattern_ops"


