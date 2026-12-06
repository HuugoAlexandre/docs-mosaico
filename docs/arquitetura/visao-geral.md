---
sidebar_position: 1
title: Visão Geral
description: Visão geral da arquitetura da plataforma Mosaico.
---

# Visão Geral da Arquitetura

O **Mosaico** é estruturado como uma aplicação web modular voltada para acessibilidade, permitindo que pessoas com Transtorno do Espectro Autista (TEA) e Deficiência Intelectual interajam com jogos educativos de forma simples e previsível.

## Fluxo da plataforma

```mermaid
flowchart LR
  U[Usuário / Jogador] --> F[Interface Web Mosaico]
  F --> M[Catálogo e Motor de Jogos]
  F --> A[Preferências de Acessibilidade]
  M --> D[(Armazenamento de Dados)]
  A --> D
```

## Camadas principais

- **Interface Web Mosaico:** camada visual responsável pela navegação simplificada, suporte a teclado e toque e feedback claro.
- **Catálogo e Motor de Jogos:** organiza os jogos disponíveis e controla regras, rodadas e estímulos visuais e sonoros.
- **Preferências de Acessibilidade:** mantém ajustes individuais de interação para respeitar as necessidades de cada usuário.
- **Armazenamento de Dados:** persiste configurações, registros de uso e progresso das atividades.

:::note[Organização dos dados]
Para conhecer as entidades e os atributos utilizados pela plataforma, consulte o [Modelo de Dados](./modelo-de-dados.md).
:::

Para executar a aplicação localmente, veja também o guia de [Instalação](../guia-do-usuario/instalacao.mdx).