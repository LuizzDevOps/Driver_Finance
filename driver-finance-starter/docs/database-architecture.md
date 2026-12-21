# Arquitetura inicial — Driver Finance

## Entidades

- `profiles`: perfil associado a `auth.users`.
- `vehicles`: um veículo por usuário.
- `apps`: catálogo compartilhado (Uber, 99 e Outro).
- `categories`: categorias globais e categorias particulares.
- `transactions`: receitas e despesas efetivas.
- `receipts`: arquivos enviados e resultado da leitura por IA.
- `receipt_transactions`: associação entre comprovantes e movimentações.
- `financings`: contrato/financiamento do veículo.
- `installments`: parcelas previstas.
- `payments`: pagamentos efetivos das parcelas.
- `odometer_records`: histórico de quilometragem.

## Fluxo de comprovantes

1. Frontend solicita upload autenticado.
2. Arquivo é salvo no bucket privado `driver-receipts`, dentro de uma pasta com o UUID do usuário.
3. Backend cria o registro em `receipts` com status `uploaded`.
4. Processador altera para `processing`, extrai os campos e salva em `extracted_data`.
5. Status passa para `review`.
6. Usuário confirma os dados.
7. Backend cria as transações e associa em `receipt_transactions`.
8. Status passa para `confirmed`.

## Segurança

- RLS habilitado em todas as tabelas.
- Dados pessoais e financeiros filtrados por `auth.uid()`.
- Bucket privado com políticas por pasta de usuário.
- Chave `service_role` somente no servidor.
- O backend deve validar a propriedade de IDs relacionados; não confiar apenas nos IDs recebidos do cliente.

## Observações de modelagem

- Os valores monetários usam `numeric(12,2)`, não ponto flutuante.
- `transaction_date` representa o dia financeiro da movimentação.
- `receipts.extracted_data` guarda o JSON retornado pelo processador; os dados só viram movimentações depois da confirmação.
- Fechamentos semanais de Uber/99 devem ser relatórios sobre os ganhos diários ou lançamentos de repasse separados e conciliáveis, nunca uma segunda receita automática para o mesmo ganho.
