<?php

declare(strict_types=1);

namespace ADS\TakeHome\Repositories;

use ADS\TakeHome\Framework\MySQL;

/**
 * Location repository, mely az adatbázis műveleteket tartalmazza
 */
class LocationRepository
{
    public function __construct(
        private readonly MySQL $db,
    ) {
    }

    /**
     * @return list<array{id: int, name: string}>
     */
    public function getCities(): array
    {
        /** @var list<array{id: int, name: string}> $rows */
        $rows = $this->db->queryAssoc(
            "SELECT
                id,
                CONCAT(name, ' (', region, ')') as name

            FROM weather.cities
            ORDER BY name, region"
        );

        return $rows;
    }

    /**
     * @return list<array{region: string}>
     */
    public function getRegions(): array
    {
        /** @var list<array{region: string}> $rows */
        $rows = $this->db->queryAssoc(
            "SELECT
                DISTINCT region

            FROM weather.cities
            ORDER BY region"
        );

        return $rows;
    }
}
