// =====================================================
// TechDesk — Sistema de Gerenciamento de Chamados
// Projeto: ADS — Análise e Desenvolvimento de Sistemas
// Autor: Thiago Bondavalli
// GitHub: github.com/thiagob17
// =====================================================

// ---------- ESTADO ----------
let chamados = JSON.parse(localStorage.getItem('techdesk_chamados')) || [];
let modalChamadoId = null;

// Dados de exemplo para demonstração
const dadosExemplo = [
  {
    id: 'CHM-001',
    titulo: 'Câmera do estacionamento sem sinal',
    cliente: 'Condomínio Solar das Flores',
    contato: '(48) 99000-1111',
    categoria: 'CFTV',
    prioridade: 'Alta',
    status: 'Em Andamento',
    descricao: 'Câmera do setor B do estacionamento perdeu sinal às 14h. Possível falha no cabo ou na fonte de alimentação.',
    tecnico: 'Thiago Bondavalli',
    dataCriacao: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'CHM-002',
    titulo: 'Alarme disparando sem motivo',
    cliente: 'Farmácia Central',
    contato: '(48) 3222-0001',
    categoria: 'Alarme',
    prioridade: 'Alta',
    status: 'Aberto',
    descricao: 'O sistema de alarme está disparando espontaneamente, especialmente durante a madrugada. Cliente relata que acontece em média 3 vezes por semana.',
    tecnico: 'Thiago Bondavalli',
    dataCriacao: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'CHM-003',
    titulo: 'Portão da garagem travado aberto',
    cliente: 'Residencial Costa — Sr. Marcos',
    contato: '(48) 99123-4567',
    categoria: 'Portão Eletrônico',
    prioridade: 'Média',
    status: 'Concluído',
    descricao: 'Portão automático travou na posição aberta. Verificado e identificado problema na placa controladora. Componente substituído.',
    tecnico: 'Thiago Bondavalli',
    dataCriacao: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'CHM-004',
    titulo: 'Configurar portaria remota nova unidade',
    cliente: 'Edifício Monteverdi',
    contato: 'portaria@monteverdi.com.br',
    categoria: 'Portaria Remota',
    prioridade: 'Baixa',
    status: 'Aberto',
    descricao: 'Novo bloco D requer instalação e configuração do sistema de portaria remota. Verificar cabeamento e programar câmeras.',
    tecnico: 'Thiago Bondavalli',
    dataCriacao: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Carrega dados de exemplo na primeira vez
if (chamados.length === 0) {
  chamados = dadosExemplo;
  salvarLocal();
}

// ---------- UTILS ----------
function salvarLocal() {
  localStorage.setItem('techdesk_chamados', JSON.stringify(chamados));
}

function gerarId() {
  const num = (chamados.length + 1).toString().padStart(3, '0');
  return `CHM-${num}-${Date.now().toString().slice(-3)}`;
}

function formatarData(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function formatarDataCurta(iso) {
  const d = new Date(iso);
  const agora = new Date();
  const diff = agora - d;
  const h = Math.floor(diff / 3600000);
  if (h < 1) return 'Agora mesmo';
  if (h < 24) return `${h}h atrás`;
  const dias = Math.floor(h / 24);
  if (dias === 1) return 'Ontem';
  return `${dias} dias atrás`;
}

function getBadgeClass(status) {
  if (status === 'Aberto') return 'badge-aberto';
  if (status === 'Em Andamento') return 'badge-andamento';
  if (status === 'Concluído') return 'badge-concluido';
  return '';
}

function getPriorityClass(prioridade) {
  if (prioridade === 'Alta') return 'priority-alta';
  if (prioridade === 'Média') return 'priority-media';
  return 'priority-baixa';
}

function getPriorityBadgeClass(prioridade) {
  if (prioridade === 'Alta') return 'alta';
  if (prioridade === 'Média') return 'media';
  return 'baixa';
}

// ---------- NAVEGAÇÃO ----------
function navigate(view) {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelector(`[data-view="${view}"]`).classList.add('active');
  document.getElementById(`view-${view}`).classList.add('active');

  if (view === 'dashboard') renderDashboard();
  if (view === 'chamados') renderChamados();
}

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => navigate(btn.dataset.view));
});

// ---------- DASHBOARD ----------
function renderDashboard() {
  const total = chamados.length;
  const abertos = chamados.filter(c => c.status === 'Aberto').length;
  const andamento = chamados.filter(c => c.status === 'Em Andamento').length;
  const concluidos = chamados.filter(c => c.status === 'Concluído').length;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-aberto').textContent = abertos;
  document.getElementById('stat-andamento').textContent = andamento;
  document.getElementById('stat-concluido').textContent = concluidos;

  const recentes = [...chamados]
    .sort((a, b) => new Date(b.dataCriacao) - new Date(a.dataCriacao))
    .slice(0, 5);

  const container = document.getElementById('recentes-list');
  container.innerHTML = '';

  if (recentes.length === 0) {
    container.innerHTML = '<div class="empty-state">Nenhum chamado registrado ainda.</div>';
    return;
  }

  recentes.forEach(c => container.appendChild(criarTicketCard(c)));
}

// ---------- CHAMADOS ----------
function renderChamados() {
  const filtroStatus = document.getElementById('filtro-status').value;
  const filtroPrioridade = document.getElementById('filtro-prioridade').value;

  let lista = [...chamados].sort((a, b) => new Date(b.dataCriacao) - new Date(a.dataCriacao));

  if (filtroStatus !== 'todos') lista = lista.filter(c => c.status === filtroStatus);
  if (filtroPrioridade !== 'todos') lista = lista.filter(c => c.prioridade === filtroPrioridade);

  const container = document.getElementById('chamados-list');
  container.innerHTML = '';

  if (lista.length === 0) {
    container.innerHTML = '<div class="empty-state">Nenhum chamado encontrado com esses filtros.</div>';
    return;
  }

  lista.forEach(c => container.appendChild(criarTicketCard(c)));
}

document.getElementById('filtro-status').addEventListener('change', renderChamados);
document.getElementById('filtro-prioridade').addEventListener('change', renderChamados);

// ---------- TICKET CARD ----------
function criarTicketCard(c) {
  const card = document.createElement('div');
  card.className = 'ticket-card';
  card.innerHTML = `
    <div class="ticket-priority-bar ${getPriorityClass(c.prioridade)}"></div>
    <div class="ticket-info">
      <div class="ticket-title">${c.titulo}</div>
      <div class="ticket-meta">${c.cliente} • ${c.categoria} • ${c.id}</div>
    </div>
    <div class="ticket-right">
      <span class="badge ${getBadgeClass(c.status)}">${c.status}</span>
      <span class="ticket-date">${formatarDataCurta(c.dataCriacao)}</span>
    </div>
  `;
  card.addEventListener('click', () => abrirModal(c.id));
  return card;
}

// ---------- MODAL ----------
function abrirModal(id) {
  const c = chamados.find(x => x.id === id);
  if (!c) return;

  modalChamadoId = id;

  document.getElementById('modal-titulo').textContent = c.titulo;
  document.getElementById('modal-id').textContent = c.id;
  document.getElementById('modal-cliente').textContent = c.cliente;
  document.getElementById('modal-contato').textContent = c.contato;
  document.getElementById('modal-tecnico').textContent = c.tecnico;
  document.getElementById('modal-data').textContent = formatarData(c.dataCriacao);
  document.getElementById('modal-descricao').textContent = c.descricao;

  const statusBadge = document.getElementById('modal-status-badge');
  statusBadge.textContent = c.status;
  statusBadge.className = `badge ${getBadgeClass(c.status)}`;

  const prioBadge = document.getElementById('modal-prioridade-badge');
  prioBadge.textContent = c.prioridade;
  prioBadge.className = `badge badge-prioridade ${getPriorityBadgeClass(c.prioridade)}`;

  const catBadge = document.getElementById('modal-categoria-badge');
  catBadge.textContent = c.categoria;
  catBadge.className = 'badge badge-cat';

  document.getElementById('modal-status-select').value = c.status;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modal-overlay')) return;
  document.getElementById('modal-overlay').classList.add('hidden');
  modalChamadoId = null;
}

function atualizarStatus() {
  const novoStatus = document.getElementById('modal-status-select').value;
  const idx = chamados.findIndex(c => c.id === modalChamadoId);
  if (idx === -1) return;

  chamados[idx].status = novoStatus;
  salvarLocal();

  const statusBadge = document.getElementById('modal-status-badge');
  statusBadge.textContent = novoStatus;
  statusBadge.className = `badge ${getBadgeClass(novoStatus)}`;

  document.getElementById('modal-overlay').classList.add('hidden');
  modalChamadoId = null;

  renderDashboard();
  renderChamados();
}

function excluirChamado() {
  if (!confirm('Tem certeza que deseja excluir este chamado?')) return;
  chamados = chamados.filter(c => c.id !== modalChamadoId);
  salvarLocal();
  document.getElementById('modal-overlay').classList.add('hidden');
  modalChamadoId = null;
  renderDashboard();
  renderChamados();
}

// ---------- NOVO CHAMADO ----------
function salvarChamado() {
  const titulo = document.getElementById('form-titulo').value.trim();
  const cliente = document.getElementById('form-cliente').value.trim();
  const contato = document.getElementById('form-contato').value.trim();
  const categoria = document.getElementById('form-categoria').value;
  const prioridade = document.getElementById('form-prioridade').value;
  const descricao = document.getElementById('form-descricao').value.trim();
  const tecnico = document.getElementById('form-tecnico').value.trim();

  const feedback = document.getElementById('form-feedback');

  if (!titulo || !cliente || !categoria || !prioridade || !descricao) {
    feedback.textContent = 'Por favor, preencha todos os campos obrigatórios.';
    feedback.style.background = 'rgba(240,79,90,0.1)';
    feedback.style.borderColor = 'rgba(240,79,90,0.3)';
    feedback.style.color = 'var(--red)';
    feedback.classList.remove('hidden');
    setTimeout(() => feedback.classList.add('hidden'), 3000);
    return;
  }

  const novoChamado = {
    id: gerarId(),
    titulo,
    cliente,
    contato: contato || 'Não informado',
    categoria,
    prioridade,
    status: 'Aberto',
    descricao,
    tecnico: tecnico || 'Não informado',
    dataCriacao: new Date().toISOString()
  };

  chamados.unshift(novoChamado);
  salvarLocal();
  clearForm();

  feedback.textContent = `Chamado ${novoChamado.id} registrado com sucesso!`;
  feedback.style.background = 'rgba(46,204,138,0.1)';
  feedback.style.borderColor = 'rgba(46,204,138,0.3)';
  feedback.style.color = 'var(--green)';
  feedback.classList.remove('hidden');
  setTimeout(() => feedback.classList.add('hidden'), 4000);
}

function clearForm() {
  ['form-titulo','form-cliente','form-contato','form-descricao'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('form-categoria').value = '';
  document.getElementById('form-prioridade').value = '';
  document.getElementById('form-tecnico').value = 'Thiago Bondavalli';
}

// ---------- DATA ----------
function setarData() {
  const el = document.getElementById('current-date');
  if (el) {
    el.textContent = new Date().toLocaleDateString('pt-BR', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
    });
  }
}

// ---------- INIT ----------
setarData();
renderDashboard();
