<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

/**
 * Seeder responsável por popular a tabela "users" com dados iniciais.
 *
 * É executado automaticamente com:
 * php artisan db:seed --class=UserSeeder
 */
class UserSeeder extends Seeder
{
    /**
     * Executa a inserção dos registros de exemplo.
     *
     * Cria 25 usuários com nome, email e telefone se não houver nenhum usuário cadastrado no banco.
     */
    public function run(): void
    {
        if (User::count() == 0) {
            User::insert([
                [
                    'name' => 'Daniel Leite',
                    'email' => 'daniel@example.com',
                    'phone' => '(11) 99999-9999',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Maria Souza',
                    'email' => 'maria@example.com',
                    'phone' => '(11) 98888-8888',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Carlos Silva',
                    'email' => 'carlos@example.com',
                    'phone' => '(11) 97777-7777',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Ana Oliveira',
                    'email' => 'ana@example.com',
                    'phone' => '(11) 96666-6666',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Pedro Santos',
                    'email' => 'pedro@example.com',
                    'phone' => '(11) 95555-5555',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Juliana Costa',
                    'email' => 'juliana@example.com',
                    'phone' => '(11) 94444-4444',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Ricardo Almeida',
                    'email' => 'ricardo@example.com',
                    'phone' => '(11) 93333-3333',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Fernanda Lima',
                    'email' => 'fernanda@example.com',
                    'phone' => '(11) 92222-2222',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Bruno Rodrigues',
                    'email' => 'bruno@example.com',
                    'phone' => '(11) 91111-1111',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Camila Martins',
                    'email' => 'camila@example.com',
                    'phone' => '(11) 90000-0000',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Lucas Pereira',
                    'email' => 'lucas@example.com',
                    'phone' => '(21) 99999-9999',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Amanda Barbosa',
                    'email' => 'amanda@example.com',
                    'phone' => '(21) 98888-8888',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Rafael Ferreira',
                    'email' => 'rafael@example.com',
                    'phone' => '(21) 97777-7777',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Patrícia Rocha',
                    'email' => 'patricia@example.com',
                    'phone' => '(21) 96666-6666',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Diego Carvalho',
                    'email' => 'diego@example.com',
                    'phone' => '(21) 95555-5555',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Letícia Gomes',
                    'email' => 'leticia@example.com',
                    'phone' => '(31) 99999-9999',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Marcos Dias',
                    'email' => 'marcos@example.com',
                    'phone' => '(31) 98888-8888',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Isabela Cardoso',
                    'email' => 'isabela@example.com',
                    'phone' => '(31) 97777-7777',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Thiago Moreira',
                    'email' => 'thiago@example.com',
                    'phone' => '(31) 96666-6666',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Vanessa Ribeiro',
                    'email' => 'vanessa@example.com',
                    'phone' => '(31) 95555-5555',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Roberto Nunes',
                    'email' => 'roberto@example.com',
                    'phone' => '(41) 99999-9999',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Tatiane Monteiro',
                    'email' => 'tatiane@example.com',
                    'phone' => '(41) 98888-8888',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Felipe Castro',
                    'email' => 'felipe@example.com',
                    'phone' => '(41) 97777-7777',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Larissa Duarte',
                    'email' => 'larissa@example.com',
                    'phone' => '(41) 96666-6666',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Gustavo Fonseca',
                    'email' => 'gustavo@example.com',
                    'phone' => '(41) 95555-5555',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            ]);
        }
    }
}