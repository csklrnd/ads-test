<?php

declare(strict_types=1);

namespace ADS\TakeHome\Tests\Unit\Request;

use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Requests\RegionWeatherRequest;
use Exception;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

class RegionWeatherRequestTest extends TestCase
{
    #[Test]
    public function testValidRequest(): void
    {
        $baseRequest = new HttpRequest(query: [
            'region' => 'Teszt',
            'dateFrom' => '20200101',
            'dateTo' => '20200202',
        ]);

        $request = new RegionWeatherRequest($baseRequest);
        $values = $request->getValues();

        $this->assertSame([
            'region' => 'Teszt',
            'dateFrom' => 20200101,
            'dateTo' => 20200202,
        ], $values);
    }

    #[Test]
    public function testGetOnlyTheCorrectParametersFromQuery(): void
    {
        $baseRequest = new HttpRequest(query: [
            'region' => 'Teszt',
            'semmi' => 'valami',
            'dateFrom' => '20200101',
            'dateTo' => '20200202',
            'language' => '1'
        ]);

        $request = new RegionWeatherRequest($baseRequest);
        $values = $request->getValues();

        $this->assertSame([
            'region' => 'Teszt',
            'dateFrom' => 20200101,
            'dateTo' => 20200202,
        ], $values);
    }

    /**
     * @return array<string, array{mixed}>
     */
    public static function invalidRegionProvider(): array
    {
        return [
            'int 0' => [0],
            'string' => ['0'],
            'üres string' => [''],
            'null' => [null],
            'false' => [false],
        ];
    }

    #[DataProvider('invalidRegionProvider')]
    public function testExceptionThrowingWhenCityIdIsInvalid(mixed $region): void
    {
        $baseRequest = new HttpRequest(query: [
            'region' => $region
        ]);

        $request = new RegionWeatherRequest($baseRequest);

        $this->expectException(Exception::class);
        $this->expectExceptionMessage('Hiányzó vagy érvénytelen régió');

        $values = $request->getValues();
    }
}
