<?php

declare(strict_types=1);

namespace ADS\TakeHome\Services;

use ADS\TakeHome\Repositories\LocationRepository;

/**
 * Location service, mely a controller és a repository közti kapcsolatért és a különböző funkciók megvalósításáért felel
 */
class LocationService
{
    public function __construct(
        private readonly LocationRepository $locationRepository,
    ) {
    }

    public function getCities(): array
    {
        return $this->locationRepository->getCities();
    }

    public function getRegions(): array
    {
        return $this->locationRepository->getRegions();
    }
}
