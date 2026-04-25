# TechDesk — Sistema de Gerenciamento de Chamados Técnicos

> Projeto desenvolvido como parte da formação em **Análise e Desenvolvimento de Sistemas (ADS)**.

![Status](https://img.shields.io/badge/status-concluído-brightgreen)
![Tecnologias](https://img.shields.io/badge/tecnologias-HTML%20%7C%20CSS%20%7C%20JavaScript-blue)
![Licença](https://img.shields.io/badge/licença-MIT-orange)

---

## Sobre o projeto

O **TechDesk** é um sistema web de gerenciamento de chamados técnicos voltado para empresas de segurança eletrônica, suporte técnico e manutenção. Permite registrar, acompanhar e gerenciar chamados de atendimento de forma prática e organizada.

A ideia surgiu da minha experiência de mais de 5 anos atuando como técnico em instalação e manutenção de sistemas de segurança eletrônica (CFTV, alarmes, portões automatizados), onde percebi a necessidade de uma ferramenta simples para organizar os atendimentos.

---

## Funcionalidades

- **Dashboard** com visão geral dos chamados por status
- **Registro de chamados** com título, cliente, categoria, prioridade e descrição
- **Filtros** por status e prioridade
- **Atualização de status** (Aberto → Em Andamento → Concluído)
- **Exclusão de chamados**
- **Persistência de dados** via `localStorage` — sem necessidade de backend
- Interface responsiva com tema escuro

---

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura e semântica |
| CSS3 | Estilização e layout (Flexbox + Grid) |
| JavaScript (Vanilla) | Lógica, DOM manipulation e estado |
| localStorage | Persistência de dados no navegador |

---

## Como rodar o projeto

1. Clone o repositório:
```bash
git clone https://github.com/thiagob17/sistema-chamados.git
```

2. Acesse a pasta do projeto:
```bash
cd sistema-chamados
```

3. Abra o arquivo `index.html` no navegador — não precisa de servidor ou instalação.

---

## Estrutura de arquivos

```
sistema-chamados/
├── index.html      # Estrutura principal da aplicação
├── style.css       # Estilos e tema visual
├── app.js          # Lógica da aplicação
└── README.md       # Documentação
```

---

## Aprendizados

Com este projeto, pratiquei:

- Manipulação do DOM com JavaScript puro
- Persistência de dados com `localStorage`
- Organização de estado em aplicações frontend
- Componentização manual de elementos HTML via JavaScript
- Layout com CSS Grid e Flexbox
- Boas práticas de nomenclatura e organização de código

---

## Próximas melhorias

- [ ] Exportar relatório em PDF
- [ ] Campo de histórico de atualizações por chamado
- [ ] Gráfico de chamados por categoria
- [ ] Versão com backend (Node.js + banco de dados)

---

## Autor

**Thiago Bondavalli**
Técnico em Segurança Eletrônica | Cursando ADS

- GitHub: [@thiagob17](https://github.com/thiagob17)
- Email: thiago_valli@hotmail.com
- Palhoça, SC — Brasil

---

*Projeto desenvolvido para fins educacionais e portfólio profissional.*
