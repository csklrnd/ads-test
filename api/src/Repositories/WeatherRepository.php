<?php

declare(strict_types=1);

namespace ADS\TakeHome\Repositories;

use ADS\TakeHome\Framework\MySQL;

/**
 * Weather repository, mely az adatbázis műveleteket tartalmazza
 */
class WeatherRepository
{
    public function __construct(
        private readonly MySQL $db,
    ) {
    }

    /**
     * @return list<array{date: string, min_temp: float, max_temp: float, precipitation: float}>
     */
    public function getCityWeather(int $cityId, ?int $dateFrom, ?int $dateTo): array
    {
        // Mivel nem hiányzik egyik táblából sem dátum, ezért elég az inner join..
        // ha hiányozna, akkor kellene egy subselect-es union és abból kellene szűrni, az viszont egy kicsit eszi a memóriát

        $wheres = [
            "minimum_temperatures.city_id = :cityId"
        ];
        $binds = [
            ":cityId" => $cityId
        ];

        if ($dateFrom) {
            $wheres[] = "minimum_temperatures.date >= :dateFrom";
            $binds[":dateFrom"] = $dateFrom;
        }
        if ($dateTo) {
            $wheres[] = "minimum_temperatures.date <= :dateTo";
            $binds[":dateTo"] = $dateTo;
        }

        /** @var list<array{date: string, min_temp: float, max_temp: float, precipitation: float}> $rows */
        $rows = $this->db->queryAssoc(
            "SELECT
                DATE_FORMAT(minimum_temperatures.date, '%Y-%m-%d') as date,
                minimum_temperatures.min_temp,
                maximum_temperatures.max_temp,
                precipitation.precipitation

            FROM weather.minimum_temperatures
            INNER JOIN weather.maximum_temperatures
                ON minimum_temperatures.city_id = maximum_temperatures.city_id AND minimum_temperatures.date = maximum_temperatures.date
            INNER JOIN weather.precipitation
                ON minimum_temperatures.city_id = precipitation.city_id AND minimum_temperatures.date = precipitation.date
            WHERE " . implode(" AND ", $wheres) . "
            ORDER BY minimum_temperatures.date",
            $binds
        );

        return $rows;
    }

    /**
     * @return list<array{date: string, min_temp: float, max_temp: float, precipitation: float}>
     */
    public function getRegionWeather(string $region, ?int $dateFrom, ?int $dateTo): array
    {
        // Mivel nem hiányzik egyik táblából sem dátum, ezért elég az inner join..
        // ha hiányozna, akkor kellene egy subselect-es union és abból kellene szűrni, az viszont egy kicsit eszi a memóriát

        $wheres = [
            "minimum_temperatures.city_id IN (SELECT id FROM weather.cities WHERE region LIKE :region)"
        ];
        $binds = [
            ":region" => "%" . $region . "%"
        ];

        if ($dateFrom) {
            $wheres[] = "minimum_temperatures.date >= :dateFrom";
            $binds[":dateFrom"] = $dateFrom;
        }
        if ($dateTo) {
            $wheres[] = "minimum_temperatures.date <= :dateTo";
            $binds[":dateTo"] = $dateTo;
        }

        /** @var list<array{date: string, min_temp: float, max_temp: float, precipitation: float}> $rows */
        $rows = $this->db->queryAssoc(
            "SELECT
                DATE_FORMAT(minimum_temperatures.date, '%Y-%m-%d') as date,
                ROUND(AVG(minimum_temperatures.min_temp), 2) as min_temp,
                ROUND(AVG(maximum_temperatures.max_temp), 2) as max_temp,
                ROUND(AVG(precipitation.precipitation), 2) as precipitation

            FROM weather.minimum_temperatures
            INNER JOIN weather.maximum_temperatures
                ON minimum_temperatures.city_id = maximum_temperatures.city_id AND minimum_temperatures.date = maximum_temperatures.date
            INNER JOIN weather.precipitation
                ON minimum_temperatures.city_id = precipitation.city_id AND minimum_temperatures.date = precipitation.date
            WHERE " . implode(" AND ", $wheres) . "
            GROUP BY minimum_temperatures.date
            ORDER BY minimum_temperatures.date",
            $binds
        );

        return $rows;
    }
}
