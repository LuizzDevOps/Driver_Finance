# Driver Finance

Sistema de gestão financeira para motoristas de aplicativo, preparado para múltiplos usuários.

## Stack planejada

- Frontend: React + Vite + TypeScript + Tailwind CSS + shadcn/ui
- Backend: Node.js + Express + TypeScript
- Banco/autenticação/arquivos: Supabase (PostgreSQL, Auth e Storage)
- Deploy: Vercel (frontend) e Render (backend)

## Estrutura

- `frontend/`: aplicação web responsiva.
- `backend/`: API REST e regras de negócio.
- `database/migrations/`: migrações SQL do banco.
- `docs/`: documentação técnica.

## Banco de dados

A primeira migração está em `database/migrations/001_initial_schema.sql`.

### Como aplicar

1. Crie um projeto no Supabase.
2. Abra **SQL Editor** no painel do projeto.
3. Abra o arquivo `001_initial_schema.sql`.
4. Cole o conteúdo no editor e execute.
5. Confira se as tabelas foram criadas em **Database > Tables**.
6. Confira se o bucket privado `driver-receipts` foi criado em **Storage**.

> Execute a migração em um projeto novo. Ela cria tipos, tabelas, políticas RLS e um bucket de armazenamento. Não coloque a chave `service_role` no frontend.

## Regras importantes do domínio

- Cada usuário pode cadastrar um veículo (`vehicles.user_id` é único).
- Ganhos e despesas ficam em `transactions`.
- Um comprovante pode originar várias movimentações, por isso existe `receipt_transactions`.
- O comprovante é processado antes; só após a confirmação do usuário as transações devem ser criadas.
- Parcelas previstas ficam em `installments`; pagamentos efetivos ficam em `payments`.
- O pagamento de uma parcela deve gerar ou vincular uma despesa em `transactions`, sem duplicar o valor no fluxo de caixa.
- Relatórios devem somar as movimentações confirmadas, não os documentos enviados ainda em revisão.

## Próximos passos

1. Aplicar a migração no Supabase.
2. Validar RLS com dois usuários de teste.
3. Criar o backend e autenticação.
4. Criar os endpoints de movimentações.
5. Criar a interface do dashboard.
6. Integrar o processamento de comprovantes.
