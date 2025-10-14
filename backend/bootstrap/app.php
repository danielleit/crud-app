<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

/**
 * Arquivo de inicialização do Laravel.
 * Configura o mapeamento de rotas (web e api), middlewares e tratamento de exceções.
 */
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php', // Adiciona as rotas da API REST
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Middlewares globais podem ser adicionados aqui
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Tratamento customizado de exceções
    })
    ->create();
