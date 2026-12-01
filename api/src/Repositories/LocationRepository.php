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

    public function getCities(): array
    {
        return $this->db->queryAssoc(
            "SELECT
                id,
                CONCAT(name, ' (', region, ')') as name

            FROM weather.cities
            ORDER BY name, region"
        );
    }

    public function getRegions(): array
    {
        return $this->db->queryAssoc(
            "SELECT
                DISTINCT region

            FROM weather.cities
            ORDER BY region"
        );
    }
}
