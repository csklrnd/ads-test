<?php

declare(strict_types=1);

namespace ADS\TakeHome\Tests\Unit\Request;

use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Requests\CityWeatherRequest;
use Exception;
use PHPUnit\Framework\TestCase;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;

class CityWeatherRequestTest extends TestCase
{
    #[Test]
    public function testValidRequest(): void
    {
        $baseRequest = new HttpRequest(query: [
            'cityId' => '1',
            'dateFrom' => '20200101',
            'dateTo' => '20200202',
        ]);

        $request = new CityWeatherRequest($baseRequest);
        $values = $request->getValues();

        $this->assertSame([
            'cityId' => 1,
            'dateFrom' => 20200101,
            'dateTo' => 20200202,
        ], $values);
    }

    #[Test]
    public function testGetOnlyTheCorrectParametersFromQuery(): void
    {
        $baseRequest = new HttpRequest(query: [
            'cityId' => '1',
            'semmi' => 'valami',
            'dateFrom' => '20200101',
            'dateTo' => '20200202',
            'language' => '1'
        ]);

        $request = new CityWeatherRequest($baseRequest);
        $values = $request->getValues();

        $this->assertSame([
            'cityId' => 1,
            'dateFrom' => 20200101,
            'dateTo' => 20200202,
        ], $values);
    }

    /**
     * @return array<string, array{mixed}>
     */
    public static function invalidCityIdProvider(): array
    {
        return [
            'int 0' => [0],
            'int -5' => [-5],
            'üres string' => [''],
            'string' => ['abc'],
            'null' => [null],
            'false' => [false],
        ];
    }

    #[DataProvider('invalidCityIdProvider')]
    public function testExceptionThrowingWhenCityIdIsInvalid(mixed $cityId): void
    {
        $baseRequest = new HttpRequest(query: [
            'cityId' => $cityId
        ]);

        $request = new CityWeatherRequest($baseRequest);

        $this->expectException(Exception::class);
        $this->expectExceptionMessage('Hiányzó város azonosító');

        $values = $request->getValues();
    }
}
