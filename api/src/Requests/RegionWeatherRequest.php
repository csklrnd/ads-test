<?php

declare(strict_types=1);

namespace ADS\TakeHome\Requests;

use ADS\TakeHome\Framework\HttpRequest;
use Exception;

/**
 * RegionWeatherRequest osztály, mely a szükséges request paramétereket gyűjti össze és validálja
 */
class RegionWeatherRequest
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
            'region' => [
                'filter' => FILTER_VALIDATE_REGEXP,
                'options' => [
                    'regexp' => '/^[\p{L} .-]+$/u'
                ],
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

        if (!isset($values['region']) || empty($values['region'])) {
            throw new Exception("Hiányzó vagy érvénytelen régió");
        }

        return $values;
    }
}
