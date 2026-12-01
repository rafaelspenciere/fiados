CONTROLE DE CONSUMO — VERSÃO 2

Arquivos separados:
- index.html: estrutura da página
- style.css: visual e responsividade
- script.js: funcionamento do site e URL do backend
- Code.gs: backend Google Apps Script

CONFIGURAÇÃO
1) Crie uma planilha Google nova.
2) Extensões > Apps Script. Cole Code.gs.
3) Salve e execute setupDatabase() uma vez; autorize.
4) Implantar > Nova implantação > Aplicativo da web. Executar como você. Acesso: escolha conforme quem deverá usar (qualquer pessoa com link, se for apropriado para seu caso).
5) Copie a URL /exec.
6) No script.js, substitua COLE_A_URL_DO_APPS_SCRIPT_AQUI pela URL.
7) Hospede os três arquivos do site (index.html, style.css, script.js) no mesmo diretório, por exemplo GitHub Pages, Netlify ou outro host estático.

A base criada contém Clientes, Compras, Pagamentos e Dívidas antigas. Os 50 nomes são importados da planilha original. Os saldos mensais históricos não-zero da aba Devedores são importados como dívidas antigas.

NOTA SOBRE PAGAMENTOS: pagamento é distribuído primeiro nas dívidas históricas mais antigas e depois nas compras em aberto, por data. A distribuição é registrada na aba Pagamentos.

SEGURANÇA: se publicar o app para qualquer pessoa com link, qualquer pessoa que tiver o link poderá registrar dados. Para dados financeiros, mantenha o acesso restrito ou implemente autenticação adequada.


MÓDULO EMPRESAS (VERSÃO 3)
- Nova opção Empresas no menu.
- Empresas iniciais: Goltex e Junior Transporte.
- Consumos antigos importados das duas planilhas de Outubro. As planilhas continham totais por pessoa e por intervalo de dias, então foram importados como resumos por período, não como itens/dias individuais.
- Cada empresa tem uma aba própria na planilha Google, além da aba central "Consumo Empresas".
- O site permite cadastrar outras empresas e registrar consumo por pessoa e período.
- Dentro da empresa, consulte resumo por pessoa, totais por período e histórico.
- "Baixar relatório PNG" gera uma imagem para download com total, resumo por pessoa e por período.
- O ano dos dados de Outubro não está indicado nos arquivos enviados, por isso os registros importados mantêm a referência do período sem inventar o ano.

ATUALIZAÇÃO DO APPS SCRIPT
1) Substitua Code.gs pelo arquivo novo.
2) Salve.
3) Implantar > Gerenciar implantações > Editar (lápis) > Nova versão > Implantar.
4) A primeira chamada após atualizar cria as abas Empresas, Consumo Empresas e abas próprias de Goltex/Junior Transporte e importa os resumos iniciais.
5) O site continua com a mesma URL do Apps Script no script.js.
