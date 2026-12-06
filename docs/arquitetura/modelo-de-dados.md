---
sidebar_position: 2
title: Modelo de Dados
description: Estrutura conceitual das entidades e tabelas utilizadas no Mosaico.
---

# Modelo de Dados

Esta página descreve as principais entidades conceituais usadas na organização dos jogos, perfis e preferências de acessibilidade do **Mosaico**.

## Entidades principais

| Entidade | Descrição | Principais atributos |
| :--- | :--- | :--- |
| **Perfil** | Representa o usuário ou jogador da plataforma | `id`, `nome`, `tipo_perfil`, `data_criacao` |
| **Preferência** | Configurações de acessibilidade associadas ao perfil | `id`, `perfil_id`, `som_ativo`, `alto_contraste`, `velocidade` |
| **Jogo** | Cada atividade lúdica disponível no catálogo | `id`, `titulo`, `categoria`, `nivel_dificuldade`, `ativo` |
| **Sessão** | Registro de uma partida realizada pelo usuário | `id`, `perfil_id`, `jogo_id`, `pontuacao`, `data_hora` |

## Relacionamentos

- Um **Perfil** possui um conjunto de **Preferências** de acessibilidade e pode registrar várias **Sessões**.
- Um **Jogo** pode estar associado a diversas **Sessões** ao longo do uso da plataforma.

:::info[Evolução do modelo]
Os atributos acima representam a estrutura base da documentação e podem ser expandidos conforme novos jogos e recursos de acessibilidade forem adicionados ao Mosaico. O projeto completo é bem mais robusto do que essa versão apresentada atualmente.
:::

Volte para a [Visão Geral da Arquitetura](./visao-geral.md) ou retorne à [página inicial da documentação](../intro.mdx).
