<div align="center">
  <img src="https://raw.githubusercontent.com/Xwitter-Social/backend-xwitter/main/assets/logo-sem-nome-branca.png" alt="Xwitter Logo" width="180"/>
</div>

# 🐦 Xwitter - Auth Service

> 🌐 **Auth em produção:** https://auth-xwitter.onrender.com/docs — documentação Swagger com o fluxo de login e refresh.
>
> 🧩 **Infraestrutura completa:**
>
> - Frontend: https://xwitter-social.vercel.app/
> - Backend principal: https://backend-xwitter.onrender.com/docs

Microserviço de autenticação do ecossistema **Xwitter**, responsável por emissão e renovação de tokens JWT, cadastro e validação de credenciais. Esse serviço é isolado do backend principal para facilitar escalabilidade independente, ciclos de deploy menores e políticas de segurança específicas para autenticação.

## 🔗 Repositórios relacionados

- [Xwitter-Social/frontend-xwitter](https://github.com/Xwitter-Social/frontend-xwitter) — Interface Next.js 16/React 19
- [Xwitter-Social/backend-xwitter](https://github.com/Xwitter-Social/backend-xwitter) — Core de domínio (posts, interações, timelines)


## 🚀 Tecnologias

- **NestJS 11** + **TypeScript**
- **Prisma ORM** com **PostgreSQL**
- **JWT** (access/refresh) e **bcrypt** para hashing de senhas
- **class-validator/transformer** para validação
- **Swagger** para documentação e testes interativos

## 🧭 Funcionalidades principais

- Login com identificador flexível (e-mail, username ou UUID)
- Emissão de tokens access/refresh assinados com chaves independentes
- Endpoint de refresh para rotação segura
- Endpoints utilitários para descoberta de usuários (delegados ao repositório Prisma)
- Middleware de CORS configurável via `FRONTEND_URL`

## 🧪 Ambiente local

```bash
# 1. Clone e acesse o projeto
git clone https://github.com/Xwitter-Social/auth-twitter.git
cd auth-twitter

# 2. Instale dependências
npm install

# 3. Configure variáveis de ambiente
cp .env.example .env
# ajuste DATABASE_URL, segredos JWT e FRONTEND_URL conforme seu ambiente

# 4. Gere o Prisma Client e aplique o schema
npx prisma generate
npx prisma migrate dev --name init

# (Opcional) Popular dados de desenvolvimento
npx prisma db seed

# 5. Suba o serviço em modo desenvolvimento
npm run start:dev

# API: http://localhost:3002
# Swagger: http://localhost:3002/docs
```

## 📦 Estrutura resumida

```
auth-twitter/
├── prisma/                # schema.prisma, seeds e migrations
├── src/
│   ├── auth/              # módulos, DTOs, guards e decorators
│   ├── user/              # repositório e contratos de leitura
│   └── common/            # utils, filtros e interceptors globais
├── .env.example
├── package.json
└── README.md
```

## 🧪 Qualidade

```bash
npm run lint        # ESLint
```

## 🤝 Contribuição

1. `git checkout develop && git pull`
2. Crie uma branch (`feature/ajuste-auth`)
3. Garanta que lint, testes e build estão passando
4. Abra PR relacionando a issue correspondente

> Para alterações compartilhadas (DTOs, contratos), coordene com o time responsável pelo backend principal para garantir compatibilidade entre serviços.
