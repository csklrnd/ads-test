<?php

declare(strict_types=1);

namespace ADS\TakeHome\Services;

use ADS\TakeHome\Repositories\WeatherRepository;

/**
 * Weather service, mely a controller és a repository közti kapcsolatért és a különböző funkciók megvalósításáért felel
 */
class WeatherService
{
    public function __construct(
        private readonly WeatherRepository $weatherRepository,
    ) {
    }

    /**
     * @return list<array{date: string, min_temp: float, max_temp: float, precipitation: float}>
     */
    public function getCityWeather(int $cityId, ?int $dateFrom, ?int $dateTo): array
    {
        return $this->weatherRepository->getCityWeather($cityId, $dateFrom, $dateTo);
    }

    /**
     * @return list<array{date: string, min_temp: float, max_temp: float, precipitation: float}>
     */
    public function getRegionWeather(string $region, ?int $dateFrom, ?int $dateTo): array
    {
        return $this->weatherRepository->getRegionWeather($region, $dateFrom, $dateTo);
    }
}
