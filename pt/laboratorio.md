# Laboratório de projetos

Treze projetos para treinar o método, do mais simples ao mais exigente.

[← Voltar ao início](../)

## Conteúdo complementar 2 — Laboratório de projetos

**Objetivo:** treinar o método com treze projetos diferentes da boutique, do mais simples ao mais exigente, cada um com um desafio novo.

![Três projetos novos para treinar o método](./imagens/n14_laboratorio.jpg)

Cada projeto traz o problema, o MVP, as tabelas, as regras de segurança e um "desafio extra". Usa o mesmo caminho do tutorial: protótipo → `CLAUDE.md` → tabelas com GRANT e RLS → ecrãs → testes → publicação.

## Projeto A — Troca de livros da turma 📚

**Problema:** os alunos compram livros escolares novos todos os anos, enquanto os do ano anterior ficam parados em casa.

**MVP:** (1) publicar um livro para troca ou doação; (2) procurar por disciplina e ano; (3) pedir um livro; (4) o dono aceita ou recusa.

| Tabela | Colunas principais |
|---|---|
| `perfis` | id, nome_visivel, turma |
| `livros` | id, dono_id, titulo, disciplina, ano, estado, disponivel |
| `pedidos` | id, livro_id, pedinte_id, estado (pendente, aceite, recusado) |

**Regras de segurança:**

- Todos os utilizadores com sessão veem os livros disponíveis; só o dono altera ou apaga os seus.
- Um pedido só é visto pelo pedinte e pelo dono do livro.
- Aceitar um pedido é uma **função no servidor** que, numa transação, marca o pedido como aceite, recusa os outros pedidos do mesmo livro e põe o livro como indisponível.

**Desafio extra:** ninguém pode pedir o próprio livro, nem ter mais de 3 pedidos pendentes. Onde pões estas regras?

**Cuidado com a privacidade:** é uma app para menores. Mostra só o primeiro nome e a turma, nunca o e-mail. Combina com a escola e com os encarregados de educação antes de a usar.

![Projeto A: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_A.png)

*Projeto A: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** publicar, procurar, pedir, aceitar ou recusar.
- **Versão 2:** limite de 3 pedidos pendentes e proibição de pedir o próprio livro.
- **Versão 3:** lista de espera por livro e aviso quando fica disponível.

**Expansões futuras (ideias, não obrigações):** fotografia da capa (Storage, com tamanho limitado); vários anos letivos e turmas; painel para o professor responsável.


## Projeto B — Marcações do barbeiro do bairro ✂️

**Problema:** o barbeiro perde clientes porque não atende o telefone enquanto corta cabelo, e há marcações em duplicado.

**MVP:** (1) ver horários livres; (2) marcar uma hora; (3) cancelar até 2 horas antes; (4) o barbeiro (admin) vê o dia e marca faltas.

| Tabela | Colunas principais |
|---|---|
| `perfis` | id, papel (cliente, admin) |
| `servicos` | id, nome, duracao_min, preco |
| `marcacoes` | id, cliente_id, servico_id, inicio, fim, estado |

**Regras de segurança:**

- Os clientes veem os horários ocupados **sem** saber quem os ocupou.
- Cada cliente só vê e cancela as suas marcações.
- Marcar é uma **função no servidor** que verifica sobreposições. Para impedir duas marcações à mesma hora, mesmo com dois cliques simultâneos, pede ao Claude Code uma **restrição de exclusão** (`exclude using gist`) sobre o intervalo de tempo.

> **🧠 EM LINGUAGEM SIMPLES — restrição de exclusão**
>
> Pensa na agenda de uma sala de reuniões que recusa sozinha uma marcação se a sala já estiver ocupada àquela hora. A **restrição de exclusão** é essa regra dentro da base de dados: duas marcações não se podem sobrepor, nem que cheguem no mesmo segundo.
>
> **✅ O QUE PRECISAS DE RETER**
>
> - Quem impede a sobreposição é a base de dados, não o ecrã.
> - Pede-a ao Claude Code pelo nome e testa com duas marcações à mesma hora.
>
> **🔍 COMO OS PROFISSIONAIS CHAMAM A ISTO:** *exclusion constraint* (`exclude using gist`). No PostgreSQL precisa da extensão `btree_gist`.

**Desafio extra:** fusos horários. Guarda as horas em `timestamptz` e mostra-as na hora local do cliente.

![Projeto B: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_B.png)

*Projeto B: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** ver horários, marcar, cancelar, agenda do barbeiro.
- **Versão 2:** restrição de exclusão e fusos horários (timestamptz).
- **Versão 3:** lembrete por e-mail na véspera.

**Expansões futuras (ideias, não obrigações):** vários barbeiros, cada um com a sua agenda; lista de espera quando alguém cancela; relatório de faltas por mês.


## Projeto C — Inscrições do clube desportivo ⚽

**Problema:** as inscrições nos treinos fazem-se por mensagens, e o treinador não sabe quantos vêm nem se as autorizações estão em dia.

**MVP:** (1) calendário de treinos; (2) inscrever um atleta (com vagas limitadas); (3) lista de presenças para o treinador; (4) aviso quando um treino é cancelado.

| Tabela | Colunas principais |
|---|---|
| `perfis` | id, papel (encarregado, treinador) |
| `atletas` | id, encarregado_id, nome, escalao |
| `treinos` | id, data, escalao, vagas |
| `inscricoes` | id, treino_id, atleta_id, presente |

**Regras de segurança:**

- Cada encarregado só vê os seus atletas e as inscrições deles.
- O treinador vê todos os atletas do seu escalão, mas não altera dados pessoais.
- Inscrever é uma **função no servidor** que bloqueia o treino (`for update`), confirma as vagas e impede inscrições duplicadas, como o stock na boutique.

**Desafio extra:** os atletas são menores. Que dados são mesmo necessários? Escreve a política de privacidade em linguagem que um encarregado perceba.

![Projeto C: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_C.png)

*Projeto C: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** calendário, inscrever, presenças, aviso de cancelamento.
- **Versão 2:** vagas sem duplicados e autorizações em dia.
- **Versão 3:** notificações push quando um treino muda.

**Expansões futuras (ideias, não obrigações):** vários escalões e treinadores; quotas do clube (com pagamento de teste); histórico de presenças por atleta.


## Projeto D — Marcações numa clínica médica 🩺

**Problema:** os doentes ligam para marcar consultas e a linha está sempre ocupada; as faltas sem aviso deixam horários vazios.

**Funcionalidades:** (1) ver horários livres por especialidade e médico; (2) marcar e desmarcar; (3) lembrete na véspera; (4) a receção vê a agenda do dia.

| Tabela | Colunas principais |
|---|---|
| `doentes` | id, nome, telefone, data_nascimento |
| `medicos` | id, nome, especialidade |
| `horarios` | id, medico_id, inicio, fim, livre |
| `consultas` | id, doente_id, horario_id, estado (marcada, realizada, faltou, cancelada) |

**Desafios técnicos:** dois doentes não podem marcar o mesmo horário (função `marcar` com bloqueio, como o stock da boutique); lembretes automáticos por e-mail; a receção vê todos, cada doente só vê as suas.

**Possível monetização:** SaaS por clínica, com mensalidade por médico.

**Cuidado com a privacidade:** **dados de saúde têm proteção legal reforçada na maioria dos países.** No MVP, não guardes motivos de consulta nem diagnósticos. Antes de uso real, são obrigatórios um profissional de proteção de dados e a aprovação da clínica. Este projeto é para treinar com dados inventados.

![Projeto D: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_D.png)

*Projeto D: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** horários, marcar e desmarcar, lembrete, agenda da receção.
- **Versão 2:** bloqueio do horário e lembretes automáticos.
- **Versão 3:** relatório de faltas e lista de espera.

**Expansões futuras (ideias, não obrigações):** várias clínicas (SaaS por clínica); agenda exportável para o calendário do médico; só com dados inventados até haver aprovação profissional.


## Projeto E — Gestão escolar: trabalhos de casa 🎒

**Problema:** os trabalhos de casa são ditados nas aulas, ficam em cadernos diferentes e os encarregados de educação não sabem o que há para fazer.

**Funcionalidades:** (1) o professor publica um trabalho por turma, com prazo; (2) o aluno vê a sua lista e marca como feito; (3) o encarregado de educação vê a lista do seu educando.

| Tabela | Colunas principais |
|---|---|
| `perfis` | id, nome_visivel, papel (aluno, professor, encarregado) |
| `turmas` | id, nome, ano_letivo |
| `membros_turma` | turma_id, perfil_id |
| `trabalhos` | id, turma_id, professor_id, titulo, prazo |
| `entregas` | trabalho_id, aluno_id, feito_em |
| `educandos` | encarregado_id, aluno_id |

**Desafios técnicos:** três papéis com permissões diferentes na mesma tabela (RLS com várias regras); a relação encarregado–aluno tem de ser confirmada pela escola, não declarada pelo próprio.

**Possível monetização:** licença anual por escola; grátis para professores individuais.

**Cuidado com a privacidade:** dados de menores. Mínimo de dados, nenhum dado visível entre famílias, e só com acordo da escola.

**Extensão — modo estudo (antes "Study Buddy"):** acrescenta a cada trabalho uma lista de passos que o aluno vai marcando e um temporizador de estudo de 25 minutos. Desafio técnico: o progresso é privado (só o aluno o vê); o professor vê apenas "entregue / por entregar".

![Projeto E: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_E.png)

*Projeto E: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** turmas, trabalhos, entregas, vista do encarregado.
- **Versão 2:** três papéis com visibilidades diferentes.
- **Versão 3:** resumo semanal por e-mail aos encarregados.

**Expansões futuras (ideias, não obrigações):** anexos do professor (PDF, com limite); calendário de testes da turma; vários anos letivos sem misturar dados.


## Projeto F — Condomínio 🏢

**Problema:** avisos em papel no elevador, quotas pagas sem registo claro e avarias comunicadas por telefone a quem nem sempre atende.

**Funcionalidades:** (1) avisos da administração; (2) cada fração vê as suas quotas e o que está por pagar; (3) reportar uma avaria com fotografia; (4) reservar a sala comum.

| Tabela | Colunas principais |
|---|---|
| `fracoes` | id, designacao, permilagem |
| `moradores` | perfil_id, fracao_id, papel (proprietário, inquilino, administrador) |
| `quotas` | id, fracao_id, mes, valor, pago_em |
| `ocorrencias` | id, fracao_id, descricao, foto_url, estado |
| `reservas` | id, fracao_id, espaco, inicio, fim |

**Desafios técnicos:** valores das quotas calculados no servidor a partir da permilagem; fotografias num armazém de ficheiros com acesso restrito; reservas sem sobreposição (restrição de exclusão, como no barbeiro).

**Possível monetização:** white label para empresas de administração de condomínios, com mensalidade por prédio.

![Projeto F: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_F.png)

*Projeto F: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** frações, quotas, ocorrências, reservas da sala.
- **Versão 2:** quotas pela permilagem e reservas sem sobreposição.
- **Versão 3:** avisos da administração para todos.

**Expansões futuras (ideias, não obrigações):** atas das reuniões em PDF; votações simples com um voto por fração; exportar contas do ano.


## Projeto G — Restaurante: reservas e pedidos para levantar 🍝

**Problema:** as reservas chegam por telefone, mensagem e redes sociais; os pedidos para levantar são anotados à pressa e saem trocados.

**Funcionalidades:** (1) reservar mesa para dia, hora e número de pessoas; (2) encomendar pratos para levantar a uma hora; (3) a cozinha vê os pedidos por ordem de hora.

| Tabela | Colunas principais |
|---|---|
| `mesas` | id, lugares |
| `reservas` | id, cliente_id, mesa_id, inicio, pessoas, estado |
| `pratos` | id, nome, preco, disponivel |
| `pedidos` | id, cliente_id, hora_levantamento, total, estado |
| `itens_pedido` | pedido_id, prato_id, quantidade, preco_unitario |

**Desafios técnicos:** atribuir automaticamente a mesa certa ao número de pessoas; limitar quantos pedidos a cozinha aceita por cada 15 minutos; ementa do dia que muda sem apagar pedidos antigos.

**Possível monetização:** mensalidade fixa por restaurante, sem comissão por pedido (argumento forte contra as plataformas de entregas).

![Projeto G: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_G.png)

*Projeto G: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** reservas, menu, pedido para levantar, cozinha.
- **Versão 2:** capacidade da cozinha por meia hora.
- **Versão 3:** pagamento antecipado em modo de teste.

**Expansões futuras (ideias, não obrigações):** ecrã da cozinha com pedidos em tempo real; pratos do dia e alergénios bem visíveis; programa de pontos para clientes habituais.


## Projeto H — Mercado local: marketplace de artesãos 🧺

**Problema:** os artesãos da região vendem em feiras uma vez por mês; o resto do tempo não têm montra.

**Funcionalidades:** (1) cada artesão cria a sua loja e os seus produtos; (2) os clientes procuram por categoria e localidade; (3) encomendar e combinar levantamento; (4) avaliar depois da compra.

| Tabela | Colunas principais |
|---|---|
| `vendedores` | id, perfil_id, nome_loja, localidade, verificado |
| `produtos` | id, vendedor_id, nome, preco, stock |
| `encomendas` | id, cliente_id, vendedor_id, total, comissao, estado |
| `itens` | encomenda_id, produto_id, quantidade, preco_unitario |
| `avaliacoes` | encomenda_id, nota, comentario |

**Desafios técnicos:** dois tipos de utilizador com painéis diferentes; cada vendedor só vê as suas encomendas; só quem comprou pode avaliar, e só uma vez; verificar vendedores antes de aparecerem.

**Possível monetização:** comissão por venda, ou mensalidade para vendedores com destaque.

![Projeto H: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_H.png)

*Projeto H: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** lojas, produtos, encomenda, avaliação.
- **Versão 2:** comissão calculada no servidor e uma avaliação por encomenda.
- **Versão 3:** pagamentos divididos por vendedor (modo de teste).

**Expansões futuras (ideias, não obrigações):** verificação de vendedores pela equipa; pesquisa por localidade; painel de vendas para cada artesão.


## Projeto I — Agência imobiliária 🏠

**Problema:** os interessados enviam a mesma pergunta por cinco canais e os agentes perdem contactos entre o portal, o telefone e o e-mail.

**Funcionalidades:** (1) catálogo de imóveis com fotografias e filtros; (2) pedir visita; (3) cada agente vê os seus contactos e o estado de cada um; (4) o diretor vê os números da equipa.

| Tabela | Colunas principais |
|---|---|
| `imoveis` | id, agente_id, tipo, tipologia, preco, localidade, estado |
| `fotos` | id, imovel_id, url, ordem |
| `contactos` | id, imovel_id, nome, telefone, email, consentimento |
| `visitas` | id, contacto_id, agente_id, data, resultado |

**Desafios técnicos:** muitas fotografias (armazenamento de ficheiros e imagens reduzidas); pesquisas com vários filtros rápidas (índices); contactos visíveis só ao agente responsável e ao diretor.

**Possível monetização:** SaaS por agência, com preço por agente.

**Cuidado com a privacidade:** os contactos são dados pessoais de terceiros: regista o consentimento e permite apagar.

![Projeto I: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_I.png)

*Projeto I: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** imóveis, fotos, contacto com consentimento, visitas.
- **Versão 2:** cada agente só vê os seus contactos.
- **Versão 3:** filtros e alertas de imóveis novos.

**Expansões futuras (ideias, não obrigações):** mapa com a zona aproximada (nunca a morada exata); relatório de visitas por agente; apagar contactos ao fim de um prazo definido.


## Projeto J — Plataforma de cursos 🎓

**Problema:** um formador dá o mesmo curso presencial dez vezes por ano e quer vendê-lo online, com o progresso de cada aluno.

**Funcionalidades:** (1) catálogo de cursos com lições em vídeo e texto; (2) comprar ou inscrever-se; (3) marcar lições como vistas e ver a percentagem; (4) certificado no fim.

| Tabela | Colunas principais |
|---|---|
| `cursos` | id, formador_id, titulo, preco, publicado |
| `licoes` | id, curso_id, ordem, titulo, video_url |
| `inscricoes` | id, curso_id, aluno_id, pago_em |
| `progresso` | inscricao_id, licao_id, vista_em |
| `certificados` | id, inscricao_id, codigo, emitido_em |

**Desafios técnicos:** só quem está inscrito vê as lições (RLS e ligações de vídeo temporárias); o certificado só é emitido no servidor quando todas as lições foram vistas; código de certificado verificável por terceiros.

**Possível monetização:** venda por curso, subscrição de acesso a todos, ou licenças para empresas formarem as suas equipas.

![Projeto J: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_J.png)

*Projeto J: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** cursos, lições, inscrição, progresso.
- **Versão 2:** acesso só a quem pagou e certificado verificável.
- **Versão 3:** pagamentos em modo de teste e cupões.

**Expansões futuras (ideias, não obrigações):** pequenos testes no fim de cada lição; página pública para verificar um certificado pelo código; comentários por lição, com moderação.


## Projeto K — O Meu Orçamento 💰

**Problema:** o dinheiro da semanada ou do primeiro trabalho desaparece e ninguém sabe para onde foi.

**Funcionalidades:** (1) registar uma entrada ou um gasto, com categoria e data; (2) ver o saldo e o total por categoria no mês; (3) definir um limite por categoria e receber um aviso quando o ultrapassas.

| Tabela | Colunas principais |
|---|---|
| `movimentos` | id, dono_id, tipo (entrada ou gasto), valor, categoria, data, nota |
| `limites` | dono_id, categoria, valor_mensal |

**Regras de segurança:** cada pessoa só vê os seus movimentos e limites (RLS por `dono_id`).

**Conceitos treinados:** variáveis, tipos (o valor é número, não texto), condições ("passou o limite?"), ciclos (somar o mês), funções puras fáceis de testar (Treino).

**Versão mais simples:** começa sem login e sem back end, guardando os dados só no aparelho (`localStorage`). Assim não há dados pessoais num servidor. Avisa o utilizador de que, se limpar os dados do navegador, perde tudo.

**Desafio extra:** os valores monetários dão erros de arredondamento (`0.1 + 0.2` não dá `0.3` em JavaScript). Guarda os valores em cêntimos (números inteiros) e escreve um teste que o prove.

**Atenção à privacidade:** dados financeiros são pessoais. Não peças dados bancários nem números de cartão: esta app só regista o que a pessoa escreve.

![Projeto K: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_K.png)

*Projeto K: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** registar, saldo e totais, limite com aviso.
- **Versão 2:** valores em cêntimos, com um teste que o prova.
- **Versão 3:** login e base de dados para usar em vários aparelhos.

**Expansões futuras (ideias, não obrigações):** gráfico do mês por categoria; objetivo de poupança; exportar para CSV.


## Projeto L — Assistente de Estudo com IA 🤖

**Problema:** antes de um teste, os alunos querem perguntas de treino sobre a matéria, e o professor não tem tempo para as escrever para todos.

**Funcionalidades:** (1) o aluno cola um resumo da matéria (texto seu); (2) a app pede a um modelo de IA 5 perguntas de escolha múltipla com explicação; (3) o aluno responde e vê a pontuação; (4) pode marcar uma pergunta como errada ou confusa.

| Tabela | Colunas principais |
|---|---|
| `sessoes_estudo` | id, aluno_id, tema, criado_em |
| `perguntas` | sessao_id, pergunta, opcoes (JSON), correta, explicacao, marcada_como_errada |

**Desafios técnicos:**

- **A chave da API de IA fica no servidor**, numa função (por exemplo, uma Edge Function do Supabase, como no Anexo opcional de pagamentos), nunca no front end. Quem tiver a chave gasta o teu dinheiro.
- Pede a resposta em **JSON** com um formato fixo e valida-o antes de o mostrar (Treino 10).
- Põe um limite de pedidos por aluno e por dia, e um alerta de gastos no fornecedor de IA (Missão 12).

**IA responsável:** a app diz claramente que as perguntas foram geradas por IA e podem ter erros; o botão "esta pergunta está errada" existe por isso. Não envies nomes nem dados pessoais para o modelo: só o texto da matéria.

**Idades e contas:** a conta no fornecedor de IA é do adulto ou da escola, e os termos de cada fornecedor (idade mínima, uso por menores) aplicam-se aos utilizadores da app. Confirma-os antes de abrires a app a alunos.

![Projeto L: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_L.png)

*Projeto L: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** colar matéria, gerar 5 perguntas, responder, marcar erros.
- **Versão 2:** limite por aluno e por dia, e alerta de gastos.
- **Versão 3:** o professor revê as perguntas marcadas como erradas.

**Expansões futuras (ideias, não obrigações):** repetição espaçada das perguntas falhadas; bancos de perguntas aprovados pelo professor; modo sem IA com perguntas já guardadas.


## Projeto M — FitTrack: diário de treino 🏃

**Problema:** quem começa a treinar desiste muitas vezes porque não vê o progresso.

**Funcionalidades:** (1) registar um treino (tipo, minutos, data); (2) ver o total de minutos por semana num gráfico; (3) definir um objetivo semanal e ver a percentagem cumprida.

| Tabela | Colunas principais |
|---|---|
| `treinos` | id, dono_id, tipo, minutos, data |
| `objetivos` | dono_id, minutos_por_semana |

**Regras de segurança:** cada pessoa só vê os seus treinos e objetivos (RLS por `dono_id`).

**Novidade técnica:** dados ao longo do tempo e **gráficos**: agrupar os treinos por semana, lidar com datas e mostrar a evolução.

**Versão mais simples:** sem login nem servidor, com os dados só no aparelho (`localStorage`).

**Atenção:** isto **não** é uma app de saúde. Não registes peso, doenças, medicação nem conselhos médicos: dados de saúde têm regras legais mais apertadas, sobretudo quando os utilizadores são menores. Os objetivos são escolhidos por cada pessoa; a app não impõe metas.

**Desafio extra:** torna o gráfico acessível: acrescenta um texto que o descreva ("Esta semana: 120 de 150 minutos") e uma tabela com os mesmos números.

![Projeto M: ecrã principal, modelo de dados e arquitetura.](./imagens/lab_M.png)

*Projeto M: ecrã principal, modelo de dados e arquitetura.*

**🧭 Ficha do laboratório**

- **Versão 1 (MVP):** registar, total por semana, objetivo semanal.
- **Versão 2:** gráfico com texto e tabela equivalentes.
- **Versão 3:** login para guardar o histórico em vários aparelhos.

**Expansões futuras (ideias, não obrigações):** sequência de semanas cumpridas; lembrete opcional, que a pessoa escolhe; exportar o histórico.


## Compara os três primeiros

| | Boutique | Livros | Barbeiro | Clube |
|---|---|---|---|---|
| Recurso limitado | Stock | O próprio livro | Horas do dia | Vagas no treino |
| Função no servidor | criar_encomenda | aceitar_pedido | marcar | inscrever |
| Proteção contra duplicados | Chave de idempotência | Estado do pedido | Restrição de exclusão | `unique (treino_id, atleta_id)` |
| Dado mais sensível | Morada | Dados de menores | Horário das pessoas | Dados de menores |

Repara no padrão: em todas as apps há **um recurso que se esgota** e uma **função no servidor** que o protege. Quando reconheces o padrão, consegues pedir à IA a solução certa à primeira.

## Compara os sete novos

| Projeto | Recurso limitado | Função no servidor | Dado mais sensível |
|---|---|---|---|
| Clínica | Horários de cada médico | `marcar` | Dados de saúde |
| Gestão escolar | — (o risco é a visibilidade) | `ligar_educando` | Dados de menores |
| Condomínio | Sala comum; valores das quotas | `calcular_quotas`, `reservar` | Situação financeira de cada fração |
| Restaurante | Mesas e capacidade da cozinha | `reservar`, `criar_pedido` | Contactos dos clientes |
| Marketplace | Stock de cada artesão | `criar_encomenda`, `avaliar` | Moradas e pagamentos |
| Imobiliária | — (o risco é a visibilidade) | `atribuir_contacto` | Contactos de interessados |
| Cursos | Acesso às lições | `emitir_certificado` | Dados de pagamento |

Nos projetos sem recurso que se esgota, a função no servidor protege outra coisa: **quem pode ver o quê**.

## Compara os três últimos

| Projeto | Dificuldade | Novidade técnica | Cuidado principal |
|---|---|---|---|
| K — O Meu Orçamento | ⭐⭐ | Somas, limites e cêntimos; versão sem servidor | Dados financeiros pessoais |
| L — Assistente de Estudo com IA | ⭐⭐⭐⭐ | Chamar um modelo de IA a partir do servidor; validar JSON | Chave secreta, custos e respostas erradas |
| M — FitTrack | ⭐⭐ | Gráficos e dados ao longo do tempo | Não tratar dados de saúde |
