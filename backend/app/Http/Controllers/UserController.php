<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

/**
 * Controlador responsável por gerenciar as operações CRUD de usuários.
 *
 * Endpoints disponíveis:
 * - GET    /api/users        → Listar todos os usuários
 * - POST   /api/users        → Criar novo usuário
 * - PUT    /api/users/{id}   → Atualizar usuário existente
 * - DELETE /api/users/{id}   → Excluir usuário
 *
 * Todas as respostas são retornadas em formato JSON.
 */
class UserController extends Controller
{
    /**
     * Retorna todos os usuários cadastrados.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        return response()->json(User::all(), 200);
    }

    /**
     * Cria um novo usuário após validação dos dados recebidos.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     *
     * Exemplo de corpo da requisição:
     * {
     *   "name": "João Silva",
     *   "email": "joao@email.com",
     *   "phone": "(11) 99999-9999"
     * }
     */
    public function store(Request $request)
    {
        // Validação de campos obrigatórios
        $validator = Validator::make($request->all(), [
            'name'  => 'required|string|max:100',
            'email' => 'required|email|unique:users,email',
            'phone' => 'nullable|string|max:20',
        ]);

        // Retorna erro 422 se falhar a validação
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Criação do usuário
        $user = User::create($validator->validated());
        return response()->json($user, 201);
    }

    /**
     * Atualiza um usuário existente.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     *
     * Exemplo de corpo da requisição:
     * {
     *   "name": "Maria Souza",
     *   "email": "maria@dominio.com"
     * }
     */
    public function update(Request $request, $id)
    {
        // Busca o usuário
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'Usuário não encontrado'], 404);
        }

        // Validação dos campos (email único, exceto para o mesmo usuário)
        $validator = Validator::make($request->all(), [
            'name'  => 'sometimes|string|max:100',
            'email' => 'sometimes|email|unique:users,email,' . $id,
            'phone' => 'nullable|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Atualiza o registro
        $user->update($validator->validated());
        return response()->json($user, 200);
    }

    /**
     * Exclui um usuário pelo ID informado.
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy($id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'Usuário não encontrado'], 404);
        }

        $user->delete();
        return response()->json(['message' => 'Usuário excluído com sucesso'], 200);
    }
}
