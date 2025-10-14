<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Modelo responsável por representar e manipular a tabela "users" no banco de dados.
 *
 * Campos permitidos para criação/atualização:
 * - name
 * - email
 * - phone
 */
class User extends Model
{
    use HasFactory;

    /**
     * Define quais atributos podem ser atribuídos em massa (mass assignment).
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
    ];
}
