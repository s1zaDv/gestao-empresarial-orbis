let totalClientes = 8;
let totalOrdens = 12;
let totalOrcamentos = 5;
let totalProdutos = 24;
let saldoCaixa = 18230;
let numeroOrdem = 13;
let numeroOrcamento = 27;

function showPage(page, element) {
  document.querySelector('.page.active').classList.remove('active');
  document.querySelector('.nav-item.active').classList.remove('active');
  document.getElementById(page).classList.add('active');
  if (element) { element.classList.add('active'); }
  if (page == 'dashboard') { document.getElementById('crumb').innerHTML = 'Visão geral'; }
  else if (page == 'clientes') { document.getElementById('crumb').innerHTML = 'Clientes'; }
  else if (page == 'ordens') { document.getElementById('crumb').innerHTML = 'Ordens de serviço'; }
  else if (page == 'orcamentos') { document.getElementById('crumb').innerHTML = 'Orçamentos'; }
  else if (page == 'financeiro') { document.getElementById('crumb').innerHTML = 'Financeiro'; }
  else if (page == 'estoque') { document.getElementById('crumb').innerHTML = 'Estoque'; }
  else if (page == 'equipe') { document.getElementById('crumb').innerHTML = 'Equipe'; }
  else { document.getElementById('crumb').innerHTML = 'Relatórios'; }
  document.getElementById('sidebar').classList.remove('open');
}
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function toast(message) {
  let box = document.getElementById('toast');
  box.innerHTML = message;
  box.classList.add('show');
}
function money(value) { return 'R$ ' + value; }
function addCliente() {
  let nome = document.getElementById('clienteNome').value;
  let email = document.getElementById('clienteEmail').value;
  let tipo = document.getElementById('clienteTipo').value;
  document.getElementById('clientesTable').innerHTML += '<tr><td>' + nome + '<small>' + tipo + ' · Cadastro recente</small></td><td>' + email + '</td><td>Não informado</td><td>26 nov, 2026</td><td><em class="done">Ativo</em></td></tr>';
  totalClientes = totalClientes + 1;
  document.getElementById('totalClientes').innerHTML = totalClientes;
  document.getElementById('dashClientes').innerHTML = totalClientes;
  closeModal('clienteModal');
  toast('Cliente cadastrado com sucesso!');
}
function addOrdem() {
  let cliente = document.getElementById('ordemCliente').value;
  let descricao = document.getElementById('ordemDescricao').value;
  let responsavel = document.getElementById('ordemResponsavel').value;
  let valor = document.getElementById('ordemValor').value;
  let status = document.getElementById('ordemStatus').value;
  let classe = 'progress';
  if (status == 'Aguardando') { classe = 'waiting'; }
  else if (status == 'Concluída') { classe = 'done'; }
  document.getElementById('ordensTable').innerHTML += '<tr><td>OS-2026-' + numeroOrdem + '</td><td>' + cliente + '</td><td>' + descricao + '</td><td>' + responsavel + '</td><td>' + money(valor) + '</td><td><em class="' + classe + '">' + status + '</em></td><td><button class="tiny" onclick="changeStatus(this)">Alterar</button></td></tr>';
  totalOrdens = totalOrdens + 1;
  numeroOrdem = numeroOrdem + 1;
  document.getElementById('totalOrdens').innerHTML = totalOrdens;
  document.getElementById('dashOrdens').innerHTML = totalOrdens;
  closeModal('ordemModal');
  toast('Ordem de serviço criada!');
}
function addOrcamento() {
  let cliente = document.getElementById('orcamentoCliente').value;
  let descricao = document.getElementById('orcamentoDescricao').value;
  let valor = document.getElementById('orcamentoValor').value;
  let status = document.getElementById('orcamentoStatus').value;
  let classe = 'waiting';
  if (status == 'Aprovado') { classe = 'done'; }
  else if (status == 'Recusado') { classe = 'cancel'; }
  document.getElementById('orcamentosTable').innerHTML += '<tr><td>ORC-' + numeroOrcamento + '</td><td>' + cliente + '</td><td>' + descricao + '</td><td>26 nov</td><td>' + money(valor) + '</td><td><em class="' + classe + '">' + status + '</em></td></tr>';
  totalOrcamentos = totalOrcamentos + 1;
  numeroOrcamento = numeroOrcamento + 1;
  document.getElementById('totalOrcamentos').innerHTML = totalOrcamentos;
  closeModal('orcamentoModal');
  toast('Orçamento registrado!');
}
function addLancamento() {
  let descricao = document.getElementById('lancamentoDescricao').value;
  let valor = document.getElementById('lancamentoValor').value;
  let tipo = document.getElementById('lancamentoTipo').value;
  let categoria = document.getElementById('lancamentoCategoria').value;
  let classe = 'done';
  let sinal = '+ ';
  if (tipo == 'Saída') { classe = 'cancel'; sinal = '- '; saldoCaixa = saldoCaixa - valor; }
  else { saldoCaixa = saldoCaixa + Number(valor); }
  document.getElementById('financeiroTable').innerHTML += '<tr><td>' + descricao + '</td><td>' + categoria + '</td><td>26 nov</td><td><em class="' + classe + '">' + tipo + '</em></td><td>' + sinal + money(valor) + '</td></tr>';
  document.getElementById('saldoCaixa').innerHTML = money(saldoCaixa);
  closeModal('lancamentoModal');
  toast('Lançamento financeiro registrado!');
}
function addProduto() {
  let nome = document.getElementById('produtoNome').value;
  let codigo = document.getElementById('produtoCodigo').value;
  let categoria = document.getElementById('produtoCategoria').value;
  let quantidade = document.getElementById('produtoQuantidade').value;
  let classe = 'done';
  let situacao = 'Disponível';
  if (Number(quantidade) <= 10) { classe = 'cancel'; situacao = 'Estoque baixo'; }
  document.getElementById('estoqueTable').innerHTML += '<tr><td>' + nome + '</td><td>' + codigo + '</td><td>' + categoria + '</td><td>' + quantidade + ' un.</td><td><em class="' + classe + '">' + situacao + '</em></td></tr>';
  totalProdutos = totalProdutos + 1;
  document.getElementById('totalProdutos').innerHTML = totalProdutos;
  closeModal('produtoModal');
  toast('Produto adicionado ao estoque!');
}
function addColaborador() {
  let nome = document.getElementById('colaboradorNome').value;
  let cargo = document.getElementById('colaboradorCargo').value;
  let iniciais = nome.charAt(0) + nome.charAt(1);
  document.getElementById('teamGrid').innerHTML += '<article class="panel team"><b class="avatar">' + iniciais + '</b><h3>' + nome + '</h3><p>' + cargo + '</p><span>00 ordens atribuídas</span></article>';
  closeModal('colaboradorModal');
  toast('Colaborador adicionado à equipe!');
}
function changeStatus(button) {
  let row = button.parentElement.parentElement;
  let status = row.querySelector('em');
  if (status.innerHTML == 'Em andamento') { status.innerHTML = 'Concluída'; status.className = 'done'; toast('Ordem marcada como concluída.'); }
  else if (status.innerHTML == 'Aguardando') { status.innerHTML = 'Em andamento'; status.className = 'progress'; toast('Ordem iniciada.'); }
  else { status.innerHTML = 'Em andamento'; status.className = 'progress'; toast('Status atualizado.'); }
}
