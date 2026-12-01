<?php

declare(strict_types=1);

namespace ADS\TakeHome\Controllers;

use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Framework\HttpResponseInterface;
use ADS\TakeHome\Framework\JsonHttpResponse;
use ADS\TakeHome\Services\LocationService;

/**
 * Location controller osztály, mely a városokat és a régiókat adja vissza (select, autocomplete)
 */
class LocationController
{
    public function __construct(
        private readonly LocationService $locationService,
    ) {
    }

    public function getCities(HttpRequest $request): HttpResponseInterface
    {
        $rows = $this->locationService->getCities();

        return new JsonHttpResponse($rows, 200);
    }

    public function getRegions(HttpRequest $request): HttpResponseInterface
    {
        $rows = $this->locationService->getRegions();

        return new JsonHttpResponse(array_column($rows, 'region'), 200);
    }
}
