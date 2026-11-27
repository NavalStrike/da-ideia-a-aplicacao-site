# 🔬 Para ir mais longe

Secções extra para quem quer perceber mais. O livro funciona sem elas.

[← Voltar ao início](../)

## Os tipos de api que vais ouvir

> **🔬 PARA OS MAIS CURIOSOS — os tipos de API que vais ouvir**
>
> - **API interna:** a do teu próprio laboratório. Na boutique, é a API que o Supabase cria a partir das tuas tabelas e da função `criar_encomenda`.
> - **API externa:** a de outra empresa, que a tua app usa. O Stripe (pagamentos), o Sentry (erros) e o PostHog (analítica) são APIs externas.
> - **REST:** a forma mais comum. Cada coisa tem o seu endereço (`/produtos`, `/encomendas`) e pedes com verbos simples: ler, criar, mudar, apagar. É como pedir pratos de um menu fixo. A API do Supabase que usas é REST.
> - **GraphQL:** pedes exatamente os campos que queres numa só pergunta, como montar o teu próprio prato. O Supabase também a oferece (`pg_graphql`), mas a boutique não precisa dela.
>
> Não tens de escolher agora: a IA usa o que o teu projeto já tiver. O que importa é perceber, quando ela disser "chamo a API REST do Supabase", que está a pedir ao laboratório através do empregado de mesa.

## O separador network

> **🔬 PARA OS MAIS CURIOSOS — o separador Network**
>
> Com a app do tutorial aberta (Passo 8), abre F12 → **Network** e vê os pedidos a passar: endereço, método, código de estado e resposta. A biblioteca do Supabase faz estes pedidos por ti, mas por baixo é sempre o mesmo: pedido, resposta, JSON.

## Porque Muitas Aplicações Morrem Após o Lançamento 🔬

*🔬 PARA OS MAIS CURIOSOS — opcional: aprofunda a missão, mas não precisas desta secção para continuar.*

Na noite em que a app da boutique ficou online, o Bryan foi dormir às três da manhã, convencido de que a missão estava cumprida. Ao pequeno-almoço, a mãe pôs-lhe o telemóvel à frente.

— Quantas pessoas usaram a app esta noite?

— …Três. Eu, tu e a Vozica.

— Então a app existe. Agora falta que viva.

Uma app online é como uma loja aberta numa rua sem montra: as portas estão abertas, mas ninguém sabe. A maioria das apps não morre por um erro técnico. Morre por uma destas quatro causas.

### Causa 1 — Falta de validação

A app resolve um problema que ninguém tem, ou que as pessoas já resolvem bem de outra forma.
**Sinal de alerta:** amigos dizem "está muito gira" e nunca mais abrem.
**Remédio:** volta à Missão 1. Pergunta pelo comportamento passado e usa a tabela de validação de problemas.

### Causa 2 — Falta de marketing

A app é boa, mas ninguém sabe que existe. "Se eu construir, eles vêm" é uma frase de filme, não um plano.
**Sinal de alerta:** não consegues dizer onde estão os teus primeiros 100 utilizadores.
**Remédio:** escreve onde eles já estão (um grupo, uma escola, uma loja, uma comunidade) e leva-lhes a app pessoalmente. A Vozica deu o endereço a cada cliente que entrava na loja, num cartão com código QR.

### Causa 3 — UX deficiente

As pessoas chegam, não percebem e saem. Não reclamam: simplesmente não voltam.
**Sinal de alerta:** muitos registos e poucas ações principais (encomendas, marcações, mensagens).
**Remédio:** vê três pessoas reais a usar a app sem as ajudar (as 5 Leis de UX da Missão 2). Onde elas hesitam é onde está o problema.

### Causa 4 — Ausência de feedback dos utilizadores

O criador decide sozinho o que vem a seguir, com base no que acha.
**Sinal de alerta:** não tens forma de um utilizador te dizer "isto não funciona".
**Remédio:** um botão "Dá a tua opinião" ou um e-mail visível, resposta em 48 horas e uma conversa por semana com um utilizador real.

```
  Lançamento
      │
      ▼
  Ninguém sabe? ────── sim ──► Causa 2 (marketing)
      │ não
      ▼
  Chegam mas não usam? ── sim ──► Causa 3 (UX)
      │ não
      ▼
  Usam uma vez e não voltam? ── sim ──► Causa 1 (validação)
      │ não                                + Causa 4 (ouvir)
      ▼
  A app está viva. Mede e melhora (Missão 10).
```

### Checklist antes de anunciar a app

- ☐ Falei com pelo menos 10 pessoas que têm o problema (Missão 1).
- ☐ Sei onde estão os primeiros 100 utilizadores e como lhes vou chegar.
- ☐ Vi pelo menos 3 pessoas a usar a app sem ajuda e corrigi onde hesitaram.
- ☐ A app tem uma forma visível de me enviarem opiniões e erros.
- ☐ Sei qual é a ação principal e vou contá-la todas as semanas (Missão 10).
- ☐ Tenho tempo reservado para responder a utilizadores nas primeiras duas semanas.
- ☐ Tenho um plano para as primeiras 4 semanas, não só para o dia do lançamento.

> **⚡ MÃO NA MASSA (15 min)**
>
> Inventa três nomes para a tua app e verifica num registador de domínios se o `.com` está livre (só verificar, não comprar). Depois clica no cadeado de um site que uses e vê a quem pertence o certificado HTTPS.
>
> **Resultado:** um nome de domínio escolhido e a certeza de que sabes reconhecer um site com HTTPS.

![O que o cadeado do HTTPS garante.](./imagens/v34_https.png)

*O que o cadeado do HTTPS garante.*

## O que cada teste não prova

> **🔬 PARA OS MAIS CURIOSOS — o que cada teste não prova**
>
> Nenhum teste, sozinho, prova que a app está pronta. O unitário não prova que as peças funcionam juntas; o de integração não prova que um utilizador consegue fazer a tarefa; o E2E não prova que a app resiste a ataques; o de segurança não prova que não há outra falha; o de desempenho não prova como se porta com milhares de pessoas ao mesmo tempo. Ferramentas para ir mais longe: Playwright (E2E) e Lighthouse no Chrome (desempenho).

## Porque as Lojas de Aplicações Rejeitam Apps 🔬

*🔬 PARA OS MAIS CURIOSOS — opcional: aprofunda a missão, mas não precisas desta secção para continuar.*

A primeira submissão da app da boutique à Google Play voltou para trás em dois dias. O motivo: o formulário de segurança dos dados dizia que a app não recolhia moradas. Recolhia.

— Rejeitaram-me! — disse o Bryan.

— Rejeitaram a *submissão* — respondeu a mãe. — Corriges, explicas e voltas a enviar. Faz parte do caminho.

As lojas rejeitam apps para proteger os utilizadores. Quase todas as rejeições caem num destes cinco grupos.

| Motivo | O que a loja vê | Exemplo típico | Como evitar |
|---|---|---|---|
| **Privacidade** | A app recolhe dados sem o dizer, ou não tem política de privacidade | O formulário de dados diz "não recolhe morada", mas a app pede a morada; não há forma de apagar a conta | Política de privacidade verdadeira e publicada; formulário de dados preenchido com o que a app faz *de facto*; opção de apagar a conta |
| **Spam e cópias** | Uma app quase igual a muitas outras, ou um site metido numa "caixa" sem valor acrescentado | Várias apps idênticas só com o nome trocado; um site embrulhado sem nada de app | Uma função útil clara; no caso da PWA nas lojas, explicar o que a app faz que o site não faz |
| **Funcionalidades falsas** | A descrição ou as capturas prometem o que a app não tem | Capturas com um ecrã de pagamentos que ainda não existe; botões "em breve" | Capturas reais da versão submetida; descrever só o que funciona hoje |
| **Erros graves** | A app fecha sozinha, fica em branco ou não deixa entrar o revisor | O revisor não tem conta e a app só funciona com sessão | Os 10 Testes da Missão 8; dar ao revisor uma conta de demonstração com instruções |
| **Conteúdos inadequados** | Conteúdo ofensivo, perigoso, ou classificação etária errada; conteúdo gerado por utilizadores sem moderação | Uma app com chat entre desconhecidos sem forma de denunciar ou bloquear | Questionário de classificação etária honesto; botões para denunciar e bloquear onde houver conteúdo de utilizadores |

### Antes de carregar em "Submeter"

- ☐ A política de privacidade está publicada e diz a verdade sobre todos os dados.
- ☐ O formulário de dados da loja bate certo com a política e com a app.
- ☐ Existe uma forma de apagar a conta e os dados.
- ☐ As capturas e a descrição mostram só o que existe nesta versão.
- ☐ O revisor tem uma conta de demonstração e instruções para chegar à função principal.
- ☐ Passei os 10 Testes da Missão 8 num telemóvel real.
- ☐ Se há conteúdo de utilizadores, há denunciar e bloquear.

![O que acontece depois de submeteres a app.](./imagens/v38_revisao_apps.png)

*O que acontece depois de submeteres a app.*


### Se a app for rejeitada

1.  Lê a mensagem toda. Diz quase sempre a regra exata e o ecrã em causa.
2.  Corrige só o que foi pedido.
3.  Responde com educação, em poucas linhas: o que mudaste e onde o revisor pode confirmar.
4.  Volta a submeter. Se discordares, usa o canal de recurso da loja, com factos.

> **🧠 EM LINGUAGEM SIMPLES — Revisão da loja**
>
> A revisão é como a inspeção de um carro. Chumbar não quer dizer que o carro não presta: quer dizer que há uma luz fundida. Trocas a lâmpada e voltas.

As regras mudam: lê as diretrizes oficiais antes de cada submissão ([App Review Guidelines da Apple](https://developer.apple.com/app-store/review/guidelines/) e [Políticas para programadores da Google Play](https://play.google/developer-content-policy/)).

> **⚡ MÃO NA MASSA (25 min)**
>
> Escreve a ficha de loja da tua app: nome (até 30 caracteres), descrição curta (até 80), três capturas desenhadas à mão e a lista de dados pessoais que a app recolhe.
>
> **Resultado:** a ficha de loja e o rascunho da tua lista de privacidade.

![Os motivos de rejeição mais comuns.](./imagens/v39_motivos_rejeicao.png)

*Os motivos de rejeição mais comuns.*

## As 5 Métricas Que Mais Importam Após o Lançamento 🔬

*🔬 PARA OS MAIS CURIOSOS — opcional: aprofunda a missão, mas não precisas desta secção para continuar.*

Depois do lançamento, os números começam a chegar e é fácil afogares-te neles. Estas cinco chegam para saber se a app está a crescer, a estagnar ou a morrer. Os números abaixo são um **exemplo** com a boutique, para veres as contas.

### 1. DAU — Utilizadores ativos por dia

**O que é:** quantas pessoas diferentes usaram a app num dia.
**Exemplo:** na terça-feira, 40 clientes abriram a app. DAU = 40.
**Pergunta que responde:** a app faz parte do dia das pessoas?

### 2. MAU — Utilizadores ativos por mês

**O que é:** quantas pessoas diferentes usaram a app pelo menos uma vez no mês.
**Exemplo:** em março, 300 clientes diferentes. MAU = 300.
**Truque:** divide DAU por MAU. 40 ÷ 300 ≈ 13%: em média, um cliente usa a app uns 4 dias por mês. Para uma loja de roupa é ótimo; para uma app de mensagens seria fraco. Compara sempre com o tipo de app.

### 3. Retenção — Quantos voltam

**O que é:** de quem experimentou, quantos voltaram ao fim de X dias.
**Exemplo:** 100 pessoas instalaram a app na semana 1; 35 voltaram ao fim de 7 dias. Retenção D7 = 35 ÷ 100 = 35%.
**Pergunta que responde:** a app tem valor real? É a métrica rainha (Debriefing desta missão).

![Uma curva de retenção e o que ela diz.](./imagens/v41_retencao.png)

*Uma curva de retenção e o que ela diz.*


### 4. Churn — Quantos desistem

**O que é:** a percentagem de utilizadores (ou clientes pagantes) que deixam de usar a app num período. É o contrário da retenção.
**Exemplo:** no início de abril, 200 clientes pagavam a subscrição de entregas grátis; 10 cancelaram durante o mês. Churn mensal = 10 ÷ 200 = 5%.
**Pergunta que responde:** o balde tem um furo? Com 5% ao mês, sem novos clientes, perdias quase metade dos atuais num ano (0,95 elevado a 12 ≈ 0,54).

![Churn: quem sai e porquê.](./imagens/v42_churn.png)

*Churn: quem sai e porquê.*


### 5. Conversão — Quantos fazem o que importa

**O que é:** de quem chega a um passo, quantos fazem a ação seguinte.
**Exemplo:** 500 pessoas viram o catálogo; 50 encomendaram. Conversão = 50 ÷ 500 = 10%.
**Pergunta que responde:** onde é que as pessoas desistem? Mede a conversão de cada passo do funil (Passo 12) e ataca o passo com a maior queda.

### Resumo em uma tabela

| Métrica | Conta | Exemplo | Se estiver baixa… |
|---|---|---|---|
| **DAU** | Pessoas diferentes num dia | 40 | Cria um motivo para voltar (novidades, avisos úteis) |
| **MAU** | Pessoas diferentes num mês | 300 | Precisas de mais pessoas a experimentar (Missão 7: marketing) |
| **Retenção D7** | Voltaram ÷ entraram | 35% | O problema é o valor da app: volta à Missão 1 |
| **Churn mensal** | Saíram ÷ havia no início | 5% | Pergunta a quem saiu porquê, antes de procurar novos clientes |
| **Conversão** | Fizeram a ação ÷ chegaram ao passo | 10% | O problema é de UX nesse passo: as 5 Leis da Missão 2 |

> **🧠 EM LINGUAGEM SIMPLES — Churn**
>
> Imagina um balde com um furo. A retenção é a água que fica; o churn é a que sai pelo furo. Encher o balde com anúncios antes de tapar o furo é deitar dinheiro fora.

**Regra do Bryan:** escolhe **uma** métrica para melhorar em cada ciclo de duas semanas. Quem tenta melhorar as cinco ao mesmo tempo não melhora nenhuma.

> **⚡ MÃO NA MASSA (15 min)**
>
> Escolhe a métrica principal da tua app e os 4 eventos que vais medir. Cria uma folha com uma coluna por dia, para os primeiros 7 dias.
>
> **Resultado:** o teu painel de lançamento, pronto a preencher.

![Um painel de produto simples para a primeira semana.](./imagens/v43_painel_produto.png)

*Um painel de produto simples para a primeira semana.*
