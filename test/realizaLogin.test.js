import { realizarLogin } from '../src/realizarLogin.js';
import assert from 'node:assert';

describe('Testes da funcionalidade de login', function () {

    it('Deve realizar login com sucesso quando e-mail e senha forem válidos', function () {

        const resultado = realizarLogin(
            'bruno@email.com',
            'senha123'
        );

        assert.deepStrictEqual(resultado, {
            mensagem: 'Login realizado com sucesso.',
            usuario: {
                id: 3,
                nome: 'Bruno Silva',
                email: 'bruno@email.com'
            }
        });
    });

    it('Deve retornar erro quando o usuário estiver com acesso expirado', function () {

        assert.throws(
            () => realizarLogin('tiago@email.com', 'senha123'),
            {
                name: 'Error',
                message: 'Usuário com acesso expirado.'
            }
        );
    });

    it('Deve retornar erro quando o e-mail for inválido', function () {

        assert.throws(
            () => realizarLogin('usuarioinvalido@email.com', 'senha123'),
            {
                name: 'Error',
                message: 'E-mail ou senha inválidos.'
            }
        );
    });

    it('Deve retornar erro quando a senha for inválida', function () {

        assert.throws(
            () => realizarLogin('tiago@email.com', 'senhaIncorreta'),
            {
                name: 'Error',
                message: 'E-mail ou senha inválidos.'
            }
        );
    });

});