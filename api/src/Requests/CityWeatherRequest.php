<?php

declare(strict_types=1);

namespace ADS\TakeHome\Requests;

use ADS\TakeHome\Framework\HttpRequest;
use Exception;

/**
 * CityWeatherRequest osztály, mely a szükséges request paramétereket gyűjti össze és validálja
 */
class CityWeatherRequest
{
    public function __construct(
        private readonly HttpRequest $request,
    ) {
    }

    /**
     * @return array<string, int|array{filter: int, flags?: int, options?: array<string, mixed>}>
     */
    public function rules(): array
    {
        return [
            'cityId' => [
                'filter'  => FILTER_VALIDATE_INT,
                'options' => ['min_range' => 1],
            ],
            'dateFrom' => FILTER_VALIDATE_INT,
            'dateTo' => FILTER_VALIDATE_INT,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function getValues(): array
    {
        $values = filter_var_array($this->request->query, $this->rules());

        if (!isset($values['cityId']) || empty($values['cityId']) || !intval($values['cityId'])) {
            throw new Exception("Hiányzó város azonosító");
        }

        return $values;
    }
}
