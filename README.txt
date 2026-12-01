CONTROLE DA LANCHONETE — VERSÃO REVISADA

O QUE FOI MELHORADO
- Painel mensal com seletor de mês: consulte o mês atual ou meses anteriores.
- Soma do consumo de todos os clientes e consumo individual, calculados a partir das Compras da planilha.
- Separação clara entre consumo registrado, pagamentos, saldo do mês, dívidas antigas e total a receber.
- Consumo histórico soma somente os registros de Compras; dívidas antigas não são adicionadas novamente, evitando duplicidade.
- Fichas individuais agora mostram consumo histórico, consumo do mês, dívidas antigas, compras abertas, total devido e pagamentos.
- Lista de clientes mostra o consumo do mês e as dívidas antigas de cada pessoa.
- Gráfico de top 5 clientes por consumo e exportação CSV do relatório mensal.
- Busca e total filtrado no histórico de lançamentos.
- Sincronização automática de 5 em 5 segundos, além do botão Atualizar.
- Fechamento mensal agora marca compras como arquivadas e cria dívida apenas para o saldo restante. As compras não são apagadas da planilha.
- Pagamentos após o fechamento abatem primeiro dívidas antigas e depois compras ainda abertas/ativas; compras arquivadas não são cobradas duas vezes.

PRESERVAÇÃO DOS DADOS
- O site continua conectado à mesma planilha Google e não substitui seus dados.
- O Apps Script adicionará apenas a coluna "Arquivado" à aba Compras, se ela ainda não existir.
- Compras existentes ficam intactas. Ao fechar um mês, os registros ficam marcados como arquivados; os saldos devidos são transferidos para Dívidas antigas.
- O arquivo backup_fiado_original.xlsx é uma cópia de segurança do arquivo Excel enviado nesta conversa. Não é necessário subir esse arquivo no GitHub Pages.

INSTALAÇÃO
1. Extraia o ZIP.
2. No GitHub, substitua apenas index.html, style.css e script.js pelos arquivos desta pasta.
3. Abra o Apps Script vinculado à planilha e substitua o Code.gs pelo Code.gs deste pacote.
4. Salve e vá em Implantar > Gerenciar implantações > Editar > Nova versão > Implantar.
5. Confirme acesso da implantação conforme sua configuração atual.
6. Abra o site e faça Ctrl+F5 uma vez.

A URL do Apps Script já está mantida no script.js. Não apague nem substitua a planilha existente.

MELHORIAS NA ÁREA DE EMPRESAS
- Painel geral das empresas com consumo acumulado, pagamentos, saldo em aberto e quantidade de pessoas.
- Cards de cada empresa mostram total consumido, pago e em aberto.
- Na ficha da empresa, filtro de período e busca por funcionário.
- Pessoas ordenadas pelo consumo do período selecionado.
- Ficha individual inclui consumo, pagamentos individuais e saldo estimado.
- Pagamento pode ser registrado para uma pessoa específica ou como pagamento geral da empresa.
- Pagamentos gerais não são distribuídos automaticamente entre funcionários; o sistema deixa isso explícito para evitar inventar rateio.
- Exportação do histórico em CSV, além do relatório em PNG.
- A aba Pagamentos Empresas ganhará a coluna opcional Pessoa, mantendo os registros antigos sem alteração.
