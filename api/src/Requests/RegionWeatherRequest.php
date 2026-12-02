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
            'region' => FILTER_SANITIZE_SPECIAL_CHARS,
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
            throw new Exception("Hiányzó régió");
        }

        return $values;
    }
}
