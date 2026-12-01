/** Controle de consumo - backend Google Apps Script */
const SHEETS = { CLIENTS: 'Clientes', PURCHASES: 'Compras', PAYMENTS: 'Pagamentos', LEGACY: 'Dívidas antigas', COMPANIES:'Empresas', COMPANY_CONSUMPTION:'Consumo Empresas', COMPANY_PAYMENTS:'Pagamentos Empresas' };
const COMPANY_SEED = [{"name": "Goltex", "records": [{"person": "Gabriel Chefe", "period": "05/10 a 09/10", "amount": 54.65, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Chefe", "period": "12/10 a 16/10", "amount": 9.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Chefe", "period": "19/10 a 23/10", "amount": 58.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Chefe", "period": "26/10 a 30/10", "amount": 3.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Silva", "period": "01/10 a 02/10", "amount": 49.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Silva", "period": "05/10 a 09/10", "amount": 108.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Silva", "period": "12/10 a 16/10", "amount": 152.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Silva", "period": "19/10 a 23/10", "amount": 128.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Silva", "period": "26/10 a 30/10", "amount": 151.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Elionay", "period": "01/10 a 02/10", "amount": 17.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Elionay", "period": "05/10 a 09/10", "amount": 29.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Elionay", "period": "19/10 a 23/10", "amount": 38.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Higor", "period": "05/10 a 09/10", "amount": 23.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lorraine", "period": "05/10 a 09/10", "amount": 13.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lorraine", "period": "19/10 a 23/10", "amount": 30.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lorraine", "period": "26/10 a 30/10", "amount": 4.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Rodriguese", "period": "01/10 a 02/10", "amount": 48.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Rodriguese", "period": "05/10 a 09/10", "amount": 82.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Rodriguese", "period": "12/10 a 16/10", "amount": 105.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Rodriguese", "period": "19/10 a 23/10", "amount": 71.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Gabriel Rodriguese", "period": "26/10 a 30/10", "amount": 100.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Julio Cesar", "period": "01/10 a 02/10", "amount": 48.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Julio Cesar", "period": "05/10 a 09/10", "amount": 35.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Julio Cesar", "period": "12/10 a 16/10", "amount": 36.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Julio Cesar", "period": "19/10 a 23/10", "amount": 59.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Julio Cesar", "period": "26/10 a 30/10", "amount": 48.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lucas", "period": "01/10 a 02/10", "amount": 78.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lucas", "period": "05/10 a 09/10", "amount": 134.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lucas", "period": "12/10 a 16/10", "amount": 127.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lucas", "period": "19/10 a 23/10", "amount": 122.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Lucas", "period": "26/10 a 30/10", "amount": 75.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Joao Vitor", "period": "01/10 a 02/10", "amount": 87.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Joao Vitor", "period": "05/10 a 09/10", "amount": 232.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Joao Vitor", "period": "12/10 a 16/10", "amount": 159.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Joao Vitor", "period": "19/10 a 23/10", "amount": 108.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Joao Vitor", "period": "26/10 a 30/10", "amount": 164.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Felipe", "period": "01/10 a 02/10", "amount": 17.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Felipe", "period": "05/10 a 09/10", "amount": 57.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Felipe", "period": "12/10 a 16/10", "amount": 46.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Felipe", "period": "19/10 a 23/10", "amount": 152.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Felipe", "period": "26/10 a 30/10", "amount": 108.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Nelton", "period": "19/10 a 23/10", "amount": 17.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}]}, {"name": "Junior Transporte", "records": [{"person": "Junior", "period": "19/10 a 23/10", "amount": 48.3, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Marcelo", "period": "01/10 a 02/10", "amount": 34.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Marcelo", "period": "05/10 a 09/10", "amount": 68.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Marcelo", "period": "12/10 a 16/10", "amount": 68.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Marcelo", "period": "19/10 a 23/10", "amount": 51.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Marcelo", "period": "26/10 a 30/10", "amount": 34.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander lanches", "period": "05/10 a 09/10", "amount": 68.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander lanches", "period": "12/10 a 16/10", "amount": 62.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander lanches", "period": "19/10 a 23/10", "amount": 22.5, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander", "period": "01/10 a 02/10", "amount": 17.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander", "period": "05/10 a 09/10", "amount": 85.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander", "period": "12/10 a 16/10", "amount": 68.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}, {"person": "Railander", "period": "19/10 a 23/10", "amount": 51.0, "notes": "Importado do resumo antigo de outubro; ano não informado"}]}];
const INITIAL_CLIENTS = ["Alessandra LAB", "Alessandra RX", "Alessa (irmã da brenda)", "Amanda", "Ana Clara", "Andressa", "Andreza", "Carlos", "Cristina", "Daiana", "Karita", "Ludimila", "Negona", "Pescaria", "Rafael Manutenção", "Rafael RX", "SR Marcio", "Stefanny", "Tagila", "Thiago", "Vito", "Wendy", "Railander", "Caio", "Douglas Empresa", "Nome 26", "Nome 27", "Nome 28", "Nome 29", "Nome 30", "Nome 31", "Nome 32", "Nome 33", "Nome 34", "Nome 35", "Nome 36", "Nome 37", "Nome 38", "Nome 39", "Nome 40", "Nome 41", "Nome 42", "Nome 43", "Nome 44", "Nome 45", "Nome 46", "Nome 47", "Nome 48", "Nome 49", "Nome 50"];
const INITIAL_LEGACY = [{"clientName": "Ana Clara", "month": "Setembro", "year": 2026, "amount": 193.52, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Cristina", "month": "Abril", "year": 2026, "amount": 29.82, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Cristina", "month": "Junho", "year": 2026, "amount": 311.74, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Cristina", "month": "Agosto", "year": 2026, "amount": 65.31, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Cristina", "month": "Setembro", "year": 2026, "amount": 6.0, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Ludimila", "month": "Maio", "year": 2026, "amount": 8.9, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Ludimila", "month": "Junho", "year": 2026, "amount": 118.81, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Ludimila", "month": "Julho", "year": 2026, "amount": 71.5, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Negona", "month": "Agosto", "year": 2026, "amount": 103.5, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Negona", "month": "Setembro", "year": 2026, "amount": 273.7, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Pescaria", "month": "Agosto", "year": 2026, "amount": 471.08, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Pescaria", "month": "Setembro", "year": 2026, "amount": 303.96, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Rafael Manutenção", "month": "Julho", "year": 2026, "amount": 463.58, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Rafael Manutenção", "month": "Agosto", "year": 2026, "amount": 202.18, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Rafael RX", "month": "Setembro", "year": 2026, "amount": 482.0, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Douglas Empresa", "month": "Maio", "year": 2026, "amount": 475.55, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Douglas Empresa", "month": "Junho", "year": 2026, "amount": 617.76, "note": "Saldo histórico importado da planilha original"}, {"clientName": "Douglas Empresa", "month": "Julho", "year": 2026, "amount": 55.63, "note": "Saldo histórico importado da planilha original"}];

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'getData';
  let data = {};
  try { data = e.parameter.data ? JSON.parse(e.parameter.data) : {}; } catch(err) {}
  let result;
  try { result = route_(action, data); } catch(err) { result = {ok:false,error:String(err)}; }
  const callback = (e.parameter.callback || '').replace(/[^a-zA-Z0-9_$\.]/g, '');
  if (callback) return ContentService.createTextOutput(callback + '(' + JSON.stringify(result) + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  let payload={}; try { payload=JSON.parse(e.postData.contents||'{}'); } catch(err) {}
  const result=route_(payload.action,payload.data||{});
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
function route_(action,d) {
  // Inicialização pesada somente na primeira execução; não formatar as abas a cada registro.
  if (PropertiesService.getScriptProperties().getProperty('INITIALIZED') !== '1') setupDatabase();
  else ensurePurchaseArchiveColumn_(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.PURCHASES));
  ensureCompanyDatabase_();
  seedCompanies_();
  switch(action) {
    case 'getData': return getData_();
    case 'addClient': return addClient_(d);
    case 'addPurchase': return addPurchase_(d);
    case 'updatePurchase': return updatePurchase_(d);
    case 'deletePurchase': return deletePurchase_(d);
    case 'addLegacyDebt': return addLegacyDebt_(d);
    case 'archiveMonth': return archiveMonth_(d);
    case 'addPayment': return addPayment_(d);
    case 'addCompany': return addCompany_(d);
    case 'addCompanyConsumption': return addCompanyConsumption_(d);
    case 'addCompanyPayment': return addCompanyPayment_(d);
    default: return {ok:false,error:'Ação desconhecida'};
  }
}
function setupDatabase() {
  const props=PropertiesService.getScriptProperties();
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  ensureSheet_(ss,SHEETS.CLIENTS,['ID','Nome','Ativo','Criado em']);
  const purchaseSheet=ensureSheet_(ss,SHEETS.PURCHASES,['ID','Cliente ID','Cliente','Data','Mês','Local','Descrição','Valor','Pago','Pago acumulado','Observações','Criado em']);
  ensurePurchaseArchiveColumn_(purchaseSheet);
  ensureSheet_(ss,SHEETS.PAYMENTS,['ID','Cliente ID','Cliente','Data','Valor','Observações','Distribuição','Criado em']);
  ensureSheet_(ss,SHEETS.LEGACY,['ID','Cliente ID','Cliente','Mês','Ano','Valor original','Pago acumulado','Observações','Criado em']);
  if(props.getProperty('INITIALIZED')!=='1') {
    const clientSheet=ss.getSheetByName(SHEETS.CLIENTS);
    if(clientSheet.getLastRow()<2) INITIAL_CLIENTS.forEach((name,i)=>clientSheet.appendRow(['C'+String(i+1).padStart(3,'0'),name,true,new Date()]));
    const map=getClientMap_();
    const debtSheet=ss.getSheetByName(SHEETS.LEGACY);
    if(debtSheet.getLastRow()<2) INITIAL_LEGACY.forEach(x=>{const cl=map[x.clientName];if(cl) debtSheet.appendRow([uid_(),cl.id,cl.name,x.month,x.year,x.amount,0,x.note,new Date()]);});
    props.setProperty('INITIALIZED','1');
  }
  [SHEETS.CLIENTS,SHEETS.PURCHASES,SHEETS.PAYMENTS,SHEETS.LEGACY].forEach(n=>formatSheet_(ss.getSheetByName(n)));
  return true;
}
function ensureSheet_(ss,name,headers) { let sh=ss.getSheetByName(name); if(!sh) sh=ss.insertSheet(name); if(sh.getLastRow()===0) sh.appendRow(headers); return sh; }
function ensurePurchaseArchiveColumn_(sh){const last=sh.getLastColumn();const headers=sh.getRange(1,1,1,last).getValues()[0].map(String);if(headers.indexOf('Arquivado')<0){sh.getRange(1,last+1).setValue('Arquivado');sh.getRange(1,last+1).setBackground('#173b32').setFontColor('#ffffff').setFontWeight('bold');} }
function formatSheet_(sh) { sh.setFrozenRows(1); sh.getRange(1,1,1,sh.getLastColumn()).setBackground('#173b32').setFontColor('#ffffff').setFontWeight('bold'); sh.autoResizeColumns(1,sh.getLastColumn()); }
function uid_() {return Utilities.getUuid();}
function rows_(name) {const sh=SpreadsheetApp.getActive().getSheetByName(name);if(sh.getLastRow()<2)return [];return sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues();}
function getClientMap_() {const map={};rows_(SHEETS.CLIENTS).forEach(r=>{map[r[1]]={id:r[0],name:r[1],active:r[2]};});return map;}
function getData_() {
 const clients=rows_(SHEETS.CLIENTS).map(r=>({id:r[0],name:r[1],active:r[2]!==false}));
 const purchases=rows_(SHEETS.PURCHASES).map(r=>({id:r[0],clientId:r[1],clientName:r[2],date:dateStr_(r[3]),month:r[4],place:r[5],description:r[6],amount:Number(r[7])||0,paidAmount:Number(r[9])||0,notes:r[10]||'',archived:r[12]===true}));
 const payments=rows_(SHEETS.PAYMENTS).map(r=>({id:r[0],clientId:r[1],clientName:r[2],date:dateStr_(r[3]),amount:Number(r[4])||0,notes:r[5]||'',distribution:r[6]||''}));
 const legacy=rows_(SHEETS.LEGACY).map(r=>({id:r[0],clientId:r[1],clientName:r[2],month:r[3],year:Number(r[4]),amount:Number(r[5])||0,paidAmount:Number(r[6])||0,notes:r[7]||''}));
 const totals=calcTotals_(clients,purchases,legacy);
 const companies=rows_(SHEETS.COMPANIES).map(r=>({id:r[0],name:r[1],active:r[2]!==false,created:dateStr_(r[3])}));
 const companyConsumptions=rows_(SHEETS.COMPANY_CONSUMPTION).map(r=>({id:r[0],companyId:r[1],companyName:r[2],person:r[3],period:r[4],amount:Number(r[5])||0,notes:r[6]||'',created:dateStr_(r[7])}));
 const companyPayments=rows_(SHEETS.COMPANY_PAYMENTS).map(r=>({id:r[0],companyId:r[1],companyName:r[2],date:dateStr_(r[3]),amount:Number(r[4])||0,notes:r[5]||'',created:dateStr_(r[6]),person:r[7]||''}));
 return {ok:true,clients,purchases,payments,legacy,companies,companyConsumptions,companyPayments,totals};
}
function calcTotals_(clients,purchases,legacy) {let consumption=0,paid=0,currentOpen=0,legacyOpen=0; purchases.forEach(p=>{consumption+=p.amount;paid+=p.paidAmount;if(!p.archived)currentOpen+=Math.max(0,p.amount-p.paidAmount);});legacy.forEach(d=>{paid+=d.paidAmount;legacyOpen+=Math.max(0,d.amount-d.paidAmount);});return {consumption,paid,open:currentOpen+legacyOpen,currentOpen,legacyOpen,clients:clients.length,purchases:purchases.length};}
function addClient_(d) {const name=String(d.name||'').trim();if(!name)return {ok:false,error:'Informe o nome'};if(rows_(SHEETS.CLIENTS).some(r=>String(r[1]).toLowerCase()===name.toLowerCase()))return {ok:false,error:'Esse cliente já existe'};const id=uid_();SpreadsheetApp.getActive().getSheetByName(SHEETS.CLIENTS).appendRow([id,name,true,new Date()]);return {ok:true,id};}
function addPurchase_(d) {const cl=findClient_(d.clientId);if(!cl)return {ok:false,error:'Cliente não encontrado'};const amount=money_(d.amount);if(amount<=0)return {ok:false,error:'Valor precisa ser maior que zero'};const date=d.date?new Date(d.date+'T12:00:00'):new Date();const month=monthName_(date);const id=uid_();SpreadsheetApp.getActive().getSheetByName(SHEETS.PURCHASES).appendRow([id,cl.id,cl.name,date,month,d.place||'Lanchonete',d.description||'',amount,d.paid?true:false,d.paid?amount:0,d.notes||'',new Date()]);return {ok:true,id};}
function updatePurchase_(d) {const sh=SpreadsheetApp.getActive().getSheetByName(SHEETS.PURCHASES);const vals=rows_(SHEETS.PURCHASES);for(let i=0;i<vals.length;i++)if(vals[i][0]===d.id){const row=i+2;const amount=money_(d.amount);sh.getRange(row,4).setValue(new Date(d.date+'T12:00:00'));sh.getRange(row,5).setValue(monthName_(new Date(d.date+'T12:00:00')));sh.getRange(row,6).setValue(d.place||'');sh.getRange(row,7).setValue(d.description||'');sh.getRange(row,8).setValue(amount);sh.getRange(row,9).setValue(!!d.paid);sh.getRange(row,10).setValue(d.paid?amount:Math.min(Number(vals[i][9])||0,amount));sh.getRange(row,11).setValue(d.notes||'');return {ok:true};}return {ok:false,error:'Compra não encontrada'};}
function deletePurchase_(d) {const sh=SpreadsheetApp.getActive().getSheetByName(SHEETS.PURCHASES);const vals=rows_(SHEETS.PURCHASES);for(let i=vals.length-1;i>=0;i--)if(vals[i][0]===d.id){sh.deleteRow(i+2);return {ok:true};}return {ok:false,error:'Compra não encontrada'};}
function addLegacyDebt_(d) {const cl=findClient_(d.clientId);if(!cl)return {ok:false,error:'Cliente não encontrado'};const amount=money_(d.amount);if(amount<=0)return {ok:false,error:'Valor inválido'};const month=String(d.month||'').trim();const year=Number(d.year)||new Date().getFullYear();SpreadsheetApp.getActive().getSheetByName(SHEETS.LEGACY).appendRow([uid_(),cl.id,cl.name,month,year,amount,0,d.notes||'Dívida histórica registrada manualmente',new Date()]);return {ok:true};}
function addPayment_(d) {const cl=findClient_(d.clientId);if(!cl)return {ok:false,error:'Cliente não encontrado'};const amount=money_(d.amount);if(amount<=0)return {ok:false,error:'Valor inválido'};let remaining=amount;const distribution=[];const legacy=rows_(SHEETS.LEGACY).map((r,i)=>({r,row:i+2})).filter(x=>x.r[1]===cl.id&&Number(x.r[5])>Number(x.r[6]||0)).sort((a,b)=>a.r[4]-b.r[4]||monthIndex_(a.r[3])-monthIndex_(b.r[3]));const purchases=rows_(SHEETS.PURCHASES).map((r,i)=>({r,row:i+2})).filter(x=>x.r[1]===cl.id&&x.r[12]!==true&&Number(x.r[7])>Number(x.r[9]||0)).sort((a,b)=>new Date(a.r[3])-new Date(b.r[3]));const shL=SpreadsheetApp.getActive().getSheetByName(SHEETS.LEGACY),shP=SpreadsheetApp.getActive().getSheetByName(SHEETS.PURCHASES);
 legacy.forEach(x=>{if(remaining<=0)return;const due=Number(x.r[5])-Number(x.r[6]||0),applied=Math.min(due,remaining);shL.getRange(x.row,7).setValue(Number(x.r[6]||0)+applied);remaining-=applied;distribution.push(x.r[3]+'/'+x.r[4]+': '+applied.toFixed(2));});
 purchases.forEach(x=>{if(remaining<=0)return;const due=Number(x.r[7])-Number(x.r[9]||0),applied=Math.min(due,remaining);shP.getRange(x.row,10).setValue(Number(x.r[9]||0)+applied);shP.getRange(x.row,9).setValue(Number(x.r[9]||0)+applied>=Number(x.r[7]));remaining-=applied;distribution.push('Compra '+dateStr_(x.r[3])+': '+applied.toFixed(2));});
 const used=amount-remaining;SpreadsheetApp.getActive().getSheetByName(SHEETS.PAYMENTS).appendRow([uid_(),cl.id,cl.name,d.date?new Date(d.date+'T12:00:00'):new Date(),amount,d.notes||'',distribution.join(' | ')||'Crédito/valor não alocado',new Date()]);return {ok:true,applied:used,unallocated:remaining,distribution:distribution.join(' | ')};}

function ensureCompanyDatabase_() {
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 ensureSheet_(ss,SHEETS.COMPANIES,['ID','Empresa','Ativa','Criada em']);
 ensureSheet_(ss,SHEETS.COMPANY_CONSUMPTION,['ID','Empresa ID','Empresa','Pessoa','Período','Valor','Observações','Criado em']);
 const paymentsSheet=ensureSheet_(ss,SHEETS.COMPANY_PAYMENTS,['ID','Empresa ID','Empresa','Data','Valor pago','Observações','Criado em','Pessoa (opcional)']);if(paymentsSheet.getLastColumn()<8)paymentsSheet.getRange(1,8).setValue('Pessoa (opcional)');
}
function seedCompanies_() {
 const props=PropertiesService.getScriptProperties();
 if(props.getProperty('COMPANIES_INITIALIZED')==='1')return;
 const ss=SpreadsheetApp.getActiveSpreadsheet(), sh=ss.getSheetByName(SHEETS.COMPANIES);
 const existing=rows_(SHEETS.COMPANIES).map(r=>String(r[1]).toLowerCase());
 COMPANY_SEED.forEach(company=>{
   let id=rows_(SHEETS.COMPANIES).find(r=>String(r[1]).toLowerCase()===company.name.toLowerCase())?.[0];
   if(!id){id=uid_();sh.appendRow([id,company.name,true,new Date()]);}
   const compSheet=ensureCompanySheet_(company.name);
   if(compSheet.getLastRow()<2){
     company.records.forEach(rec=>{
       const recId=uid_(), note=rec.notes||'';
       const row=[recId,id,company.name,rec.person,rec.period,rec.amount,note,new Date()];
       ss.getSheetByName(SHEETS.COMPANY_CONSUMPTION).appendRow(row);
       compSheet.appendRow([recId,rec.person,rec.period,rec.amount,note,new Date()]);
     });
   }
 });
 formatSheet_(sh);formatSheet_(ss.getSheetByName(SHEETS.COMPANY_CONSUMPTION));
 props.setProperty('COMPANIES_INITIALIZED','1');
}
function companySheetName_(name) {
 return 'Empresa - '+String(name||'').replace(/[\[\]*?\/\\:]/g,' ').trim().slice(0,80);
}
function ensureCompanySheet_(name) {
 const ss=SpreadsheetApp.getActiveSpreadsheet(), sheetName=companySheetName_(name);
 let sh=ss.getSheetByName(sheetName);
 if(!sh){sh=ss.insertSheet(sheetName);sh.appendRow(['ID','Pessoa','Período','Valor','Observações','Criado em']);formatSheet_(sh);}
 return sh;
}
function addCompany_(d) {
 const name=String(d.name||'').trim();
 if(!name)return {ok:false,error:'Informe o nome da empresa'};
 if(rows_(SHEETS.COMPANIES).some(r=>String(r[1]).toLowerCase()===name.toLowerCase()))return {ok:false,error:'Empresa já cadastrada'};
 const id=uid_();SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.COMPANIES).appendRow([id,name,true,new Date()]);
 ensureCompanySheet_(name);return {ok:true,id};
}
function addCompanyConsumption_(d) {
 const company=rows_(SHEETS.COMPANIES).find(r=>r[0]===d.companyId);
 if(!company)return {ok:false,error:'Empresa não encontrada'};
 const person=String(d.person||'').trim(),period=String(d.period||'').trim(),amount=money_(d.amount);
 if(!person||!period)return {ok:false,error:'Informe pessoa e período'};
 if(amount<=0)return {ok:false,error:'Valor deve ser maior que zero'};
 const id=uid_(),name=company[1],note=String(d.notes||'');
 const row=[id,company[0],name,person,period,amount,note,new Date()];
 SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.COMPANY_CONSUMPTION).appendRow(row);
 ensureCompanySheet_(name).appendRow([id,person,period,amount,note,new Date()]);
 return {ok:true,id};
}

function addCompanyPayment_(d) {
 const company=rows_(SHEETS.COMPANIES).find(r=>r[0]===d.companyId);
 if(!company)return {ok:false,error:'Empresa não encontrada'};
 const amount=money_(d.amount), date=d.date?new Date(d.date+'T12:00:00'):new Date();
 if(amount<=0)return {ok:false,error:'Informe um valor maior que zero'};
 const id=uid_(), note=String(d.notes||''), person=String(d.person||'').trim();
 SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.COMPANY_PAYMENTS).appendRow([id,company[0],company[1],date,amount,note,new Date(),person]);
 return {ok:true,id};
}


function archiveMonth_(d) {
  const month=String(d.month||'').trim(), year=Number(d.year);
  if(!month||!year)return {ok:false,error:'Informe mês e ano'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.PURCHASES);
  ensurePurchaseArchiveColumn_(sh);
  const values=rows_(SHEETS.PURCHASES); const grouped={}; const rowsToArchive=[];
  values.forEach((r,i)=>{
    if(r[12]===true)return; // evita fechar duas vezes e duplicar dívida
    const date=r[3] instanceof Date ? r[3] : new Date(r[3]);
    if(monthName_(date)===month && date.getFullYear()===year){
      const due=Math.max(0,Number(r[7]||0)-Number(r[9]||0));
      if(due>0){const id=r[1];if(!grouped[id])grouped[id]={clientId:id,name:r[2],amount:0,count:0};grouped[id].amount+=due;grouped[id].count++;}
      rowsToArchive.push(i+2);
    }
  });
  if(!rowsToArchive.length)return {ok:false,error:'Não há lançamentos ativos para esse mês. Ele pode já ter sido fechado.'};
  const legacy=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.LEGACY);
  Object.values(grouped).forEach(g=>legacy.appendRow([uid_(),g.clientId,g.name,month,year,g.amount,0,'Fechamento automático do mês; saldo de '+g.count+' lançamento(s)',new Date()]));
  // Mantém cada compra na planilha para preservar histórico; marca como arquivada.
  rowsToArchive.forEach(row=>sh.getRange(row,13).setValue(true));
  return {ok:true,clients:Object.keys(grouped).length,records:rowsToArchive.length,debts:Object.values(grouped).reduce((sum,g)=>sum+g.amount,0)};
}

function findClient_(id) {const r=rows_(SHEETS.CLIENTS).find(x=>x[0]===id);return r?{id:r[0],name:r[1]}:null;}
function money_(v) {return Math.round((Number(v)||0)*100)/100;}
function dateStr_(d) {if(!d)return '';if(typeof d==='string')return d;return Utilities.formatDate(new Date(d),Session.getScriptTimeZone(),'yyyy-MM-dd');}
function monthName_(d) {return ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'][d.getMonth()];}
function monthIndex_(m) {return ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'].indexOf(String(m).toLowerCase());}
