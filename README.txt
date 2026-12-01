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
