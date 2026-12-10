---
sidebar_position: 3
title: Autenticação e Controle de Acesso
description: Como o Mosaico gerencia sessões e separa o acesso entre alunos e administradores.
---

# Autenticação e Controle de Acesso

O **Mosaico** controla o acesso às funcionalidades da plataforma por meio de sessões autenticadas com **Better Auth** integradas ao banco **PostgreSQL** via **Prisma**, separando o ambiente de jogo do painel administrativo.

## Perfis de acesso

| Papel | Rotas permitidas | Responsabilidades principais |
| :--- | :--- | :--- |
| **Aluno** (`STUDENT`) | `/aluno/*` | Acessar salas, jogar atividades disponíveis e ajustar preferências de acessibilidade. |
| **Admin** (`ADMIN`) | `/admin/*` | Gerenciar usuários, salas, pedidos de acesso, galeria de imagens, jogos e resultados. |

## Camadas de proteção

- **Autenticação de sessão:** o Better Auth gerencia login por e-mail e senha, cookies HTTP-only e persistência de sessões no banco de dados.
- **Guarda de rotas:** as requisições para áreas protegidas são verificadas antes do acesso, bloqueando usuários sem sessão ou inativos e redirecionando cada papel para seu próprio espaço.
- **Validação no servidor:** páginas, ações e rotas de API revalidam a sessão e o papel do usuário antes de ler ou gravar dados.

:::note[Segurança de cadastro]
Os campos de papel (`role`) e status (`active`) são controlados exclusivamente pelo servidor, evitando que um usuário altere o próprio nível de permissão ao criar uma conta.
:::

Veja também a [Visão Geral da Arquitetura](./visao-geral.md) e o [Modelo de Dados](./modelo-de-dados.md).
