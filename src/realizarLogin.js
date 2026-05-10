const usuarios = [
    {
        id: 1,
        nome: 'Tiago Silva',
        email: 'tiago@email.com',
        senha: 'senha123',
        expirado: true
    },
    {
        id: 2,
        nome: 'Maria Dalva',
        email: 'maria@email.com',
        senha: 'senha123',
        expirado: true
    },
    {
        id: 3,
        nome: 'Bruno Silva',
        email: 'bruno@email.com',
        senha: 'senha123',
        expirado: false
    },
    {
        id: 4,
        nome: 'Lorena Silva',
        email: 'Lorena@email.com',
        senha: 'senha123',
        expirado: false
    }
];

export function realizarLogin(email, senha) {
    const usuario = usuarios.find(
        ({ email: usuarioEmail, senha: usuarioSenha }) =>
            usuarioEmail === email && usuarioSenha === senha
    );

    if (!usuario) {
        throw new Error('E-mail ou senha inválidos.');
    }

    if (usuario.expirado) {
        throw new Error('Usuário com acesso expirado.');
    }

    return {
        mensagem: 'Login realizado com sucesso.',
        usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email
        }
    };
}