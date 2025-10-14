<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration responsável por criar a tabela "users" no banco de dados.
 */
return new class extends Migration
{
    /**
     * Executa a migração.
     * Cria a tabela com os campos principais do usuário.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id(); // Chave primária
            $table->string('name', 100);
            $table->string('email')->unique();
            $table->string('phone', 20)->nullable();
            $table->timestamps(); // created_at e updated_at
        });
    }

    /**
     * Reverte a migração (remove a tabela "users").
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
