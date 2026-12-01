<?php

declare(strict_types=1);

namespace ADS\TakeHome\Controllers;

use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Framework\HttpResponseInterface;
use ADS\TakeHome\Framework\JsonHttpResponse;
use ADS\TakeHome\Requests\CityWeatherRequest;
use ADS\TakeHome\Requests\RegionWeatherRequest;
use ADS\TakeHome\Services\WeatherService;
use Exception;

/**
 * Weather controller osztály, mely a város és régió időjárás adatait adja vissza
 */
class WeatherController
{
    public function __construct(
        private readonly WeatherService $weatherService,
    ) {
    }

    public function getCityWeather(HttpRequest $request): HttpResponseInterface
    {
        $request = new CityWeatherRequest($request);

        try {
            $values = $request->getValues();

            $rows = $this->weatherService->getCityWeather($values["cityId"], $values["dateFrom"], $values["dateTo"]);

            return new JsonHttpResponse($rows, 200);
        } catch (Exception $e) {
            return new JsonHttpResponse(["error" => $e->getMessage()], 400);
        }
    }

    public function getRegionWeather(HttpRequest $request): HttpResponseInterface
    {
        $request = new RegionWeatherRequest($request);

        try {
            $values = $request->getValues();

            $rows = $this->weatherService->getRegionWeather($values["region"], $values["dateFrom"], $values["dateTo"]);

            return new JsonHttpResponse($rows, 200);
        } catch (Exception $e) {
            return new JsonHttpResponse(["error" => $e->getMessage()], 400);
        }
    }
}
