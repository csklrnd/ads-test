<?php

declare(strict_types=1);

namespace ADS\TakeHome\Tests\Unit\Controller;

use ADS\TakeHome\Controllers\WeatherController;
use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Framework\JsonHttpResponse;
use ADS\TakeHome\Requests\CityWeatherRequest;
use ADS\TakeHome\Services\WeatherService;
use Exception;
use PHPUnit\Framework\TestCase;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\MockObject\MockObject;

class WeatherControllerTest extends TestCase
{

    /** @var WeatherService&MockObject */
    private WeatherService $weatherService;

    private WeatherController $controller;

    protected function setUp(): void
    {
        $this->weatherService = $this->createMock(WeatherService::class);
        $this->controller = new WeatherController($this->weatherService);
    }

    public function testGetCityWeatherReturnsValidationFails(): void
    {
        $request = new HttpRequest(query: []);

        $this->weatherService
            ->expects($this->never())
            ->method('getCityWeather');

        $response = $this->controller->getCityWeather($request);

        $this->assertInstanceOf(JsonHttpResponse::class, $response);
        $this->assertSame(400, $response->getStatus());
    }

    public function testGetCityWeatherReturnsWeatherData(): void
    {
        $request = new HttpRequest(query: [
            'cityId'   => '1',
            'dateFrom' => '20200101',
            'dateTo'   => '20200102',
        ]);

        $expectedRows = [
            ['date' => '2020-01-01', 'min_temp' => -3, 'max_temp' => 5, 'precipitation' => 2.05],
            ['date' => '2020-01-02', 'min_temp' => -10, 'max_temp' => 0, 'precipitation' => 0],
        ];

        $this->weatherService
            ->expects($this->once())
            ->method('getCityWeather')
            ->with(1, 20200101, 20200102)
            ->willReturn($expectedRows);

        $response = $this->controller->getCityWeather($request);

        $this->assertInstanceOf(JsonHttpResponse::class, $response);
        $this->assertSame(200, $response->getStatus());

        $this->assertJsonStringEqualsJsonString(
            json_encode($expectedRows, JSON_THROW_ON_ERROR),
            (string) $response->getBody()
        );
    }
}
