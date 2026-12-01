<?php

namespace ADS\TakeHome;

include __DIR__ . "/../vendor/autoload.php";

use ADS\TakeHome\Controllers\ExampleController;
use ADS\TakeHome\Controllers\LocationController;
use ADS\TakeHome\Controllers\WeatherController;
use ADS\TakeHome\Framework\MySQL;
use ADS\TakeHome\Framework\Router;
use ADS\TakeHome\Repositories\LocationRepository;
use ADS\TakeHome\Repositories\WeatherRepository;
use ADS\TakeHome\Services\LocationService;
use ADS\TakeHome\Services\WeatherService;

$router = new Router();

$mysql = new MySQL("db", "weather", "root", "root");
$weatherService = new WeatherService(weatherRepository: new WeatherRepository(db: $mysql));
$locationService = new LocationService(locationRepository: new LocationRepository(db: $mysql));

$helloController = new ExampleController(greeting: "Hello", db: $mysql);
$router->addRoute("GET", "/hello", $helloController->sayHello(...));
$router->addRoute("GET", "/budapest", $helloController->getBudapestMaxTempCount(...));
// TODO: többi végpont

$locationController = new LocationController(locationService: $locationService);
$router->addRoute("GET", "/location/get-cities", $locationController->getCities(...));
$router->addRoute("GET", "/location/get-regions", $locationController->getRegions(...));

$weatherController = new WeatherController(weatherService: $weatherService);
$router->addRoute("GET", "/weather/city", $weatherController->getCityWeather(...));
$router->addRoute("GET", "/weather/region", $weatherController->getRegionWeather(...));

$router->handleRequest();
