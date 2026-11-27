# 🚀 Como fazem as equipas profissionais

Como se trabalha numa empresa: ambientes, migrações, testes automáticos, CI/CD e manutenção. São bónus: podes terminar o livro sem elas. A numeração (7.8, 10.7…) é a do livro.

[← Voltar ao início](../)

## Quanto Custa Operar Uma Aplicação Real 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

Lançar é barato. Mas o que acontece à fatura quando os utilizadores chegam? O Bryan fez as contas para uma versão da app da boutique com um extra: um **assistente de IA** que sugere conjuntos de roupa.

### Os pressupostos (escreve sempre os teus)

Por cada utilizador ativo, por mês:

- 4 visitas, com cerca de 100 pedidos ao servidor no total;
- 30 eventos de analítica;
- 3 e-mails (entrada na conta e confirmações);
- 5 perguntas ao assistente de IA, cada uma com cerca de 1 500 tokens de entrada e 300 de saída.

Com estes números, cada pergunta à IA custa cerca de **0,0003 USD** com o Claude Haiku 5.5, ou **0,006 USD** com o Claude Sonnet 5.5 (20 vezes mais).

### Três cenários por mês (USD, sem impostos)

| Serviço | 100 utilizadores | 1 000 utilizadores | 10 000 utilizadores |
|---|---|---|---|
| **Supabase** (base de dados e login) | 0 (Free, em teste) | 25 (Pro: sem pausas, com cópias de segurança) | 25 (Pro; ainda longe dos 100 000 utilizadores incluídos) |
| **Cloudflare** (alojamento) | 0 | 0 | 5 (plano pago, para não ter limite diário num dia de promoção) |
| **PostHog** (analítica) | 0 (3 000 eventos) | 0 (30 000 eventos) | 0 (300 000 eventos; o grátis vai até 1 milhão) |
| **Resend** (e-mail) | 0 (300 e-mails) | 20 (3 000 e-mails batem no limite grátis de 100 por dia) | 20 (30 000 e-mails) |
| **Claude API — Haiku 5.5** | 0,15 | 1,50 | 15 |
| **Total com Haiku** | **≈ 0,15** | **≈ 46,50** | **≈ 65** |
| *Total se usasses Sonnet 5.5* | *≈ 3* | *≈ 75* | *≈ 350* |

A isto junta-se o domínio (cerca de 11 USD por ano) e, se a app estiver nas lojas, a Apple (99 USD por ano). Preços de 20/11/2026; confirma-os no Anexo de Preços (site do livro) e nas páginas oficiais.

![Três cenários de custos mensais da boutique.](./imagens/v47_cenarios_financeiros.png)

*Três cenários de custos mensais da boutique.*


### O que estas contas ensinam

1.  **Os custos sobem aos degraus, não em linha reta.** De 100 para 1 000 utilizadores, a fatura salta de quase zero para cerca de 46 USD porque mudas de plano (Supabase Pro, Resend Pro). De 1 000 para 10 000, com 10 vezes mais pessoas, sobe só cerca de 40%.
2.  **O custo por utilizador desce.** Com 1 000 utilizadores, cada um custa cerca de 0,05 USD por mês; com 10 000, menos de 0,01.
3.  **A IA é a variável que mais pesa.** Com 10 000 utilizadores, trocar o Haiku pelo Sonnet multiplica o total por mais de cinco. Escolhe o modelo mais pequeno que faz bem a tarefa e limita quantas perguntas cada pessoa pode fazer por dia.
4.  **Os pressupostos decidem tudo.** Se cada utilizador fizer 50 perguntas à IA em vez de 5, a linha da IA multiplica-se por 10. Mede o uso real (Passo 12) e refaz as contas todos os meses.

> **🧠 EM LINGUAGEM SIMPLES — Token**
>
> Um **token** é um pedaço de texto que a IA lê ou escreve: muitas vezes é uma palavra curta ou um pedaço de uma palavra maior. Os serviços de IA cobram por milhão de tokens, como a água se paga por metro cúbico: uma pergunta custa pouco, mas um milhão de perguntas já se vê na fatura.
>
> **✅ O QUE PRECISAS DE RETER**
>
> - A IA conta, e cobra, por tokens, não por perguntas.
> - Perguntas e respostas mais compridas gastam mais tokens.
>
> **🔍 COMO OS PROFISSIONAIS CHAMAM A ISTO:** *tokens* de entrada (*input*) e de saída (*output*), que costumam ter preços diferentes.

**Três regras para não seres apanhado de surpresa:**

- Liga alertas de gastos e limites máximos em todos os serviços pagos (Consulta 1).
- Garante que a mensalidade ou a margem de cada cliente cobre o custo que ele gera (Missão Bónus).
- Nunca deixes a chave da IA no front end: alguém a usaria por ti (Missão 6, Caso 1).

## 7.8 Três ambientes: local, teste e produção 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

Até agora criaste **um** projeto Supabase. Para aprender, chega. Para uma app com clientes reais, a regra profissional é ter três ambientes separados:

| Ambiente | Para quê | Na boutique |
|---|---|---|
| **Local** | Construir e experimentar no teu computador | `npm run dev` + testes automáticos (Vitest e, para o SQL, PGlite — Anexo Técnico A4) |
| **Teste** (*staging*) | Ensaiar com dados falsos, num servidor igual ao real | Um segundo projeto Supabase (por exemplo `boutique-leila-teste`) e uma versão da app noutro endereço |
| **Produção** | Os clientes reais | O projeto Supabase principal e o domínio `boutiqueleila.com` |

Regras:

- Cada ambiente tem as **suas** chaves, guardadas nas **suas** variáveis de ambiente. Nunca uses as chaves de produção no computador para "só experimentar".
- Uma alteração passa sempre por local → teste → produção, por esta ordem.
- Os dados reais dos clientes **nunca** vão para o ambiente de teste.

> **🧠 EM LINGUAGEM SIMPLES — PGlite vs Supabase**
>
> O **PGlite** é uma base de dados PostgreSQL que corre dentro do teu computador, sem internet. Os 40 testes do Anexo Técnico do site do livro (A4) usam-no para verificar o SQL depressa e de graça. Mas o PGlite **não é** o Supabase: não tem o mesmo sistema de login, as mesmas definições nem a mesma rede. Um teste que passa no PGlite prova que o SQL está certo; não prova que o teu projeto Supabase está seguro. Para isso, repete a matriz de segurança (Passo 10.2) no projeto de teste e, com cuidado, em produção.

## 7.9 Guardar o SQL como migração 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

Colar SQL no editor do Supabase funciona, mas tem um problema: daqui a três meses ninguém sabe que alterações foram feitas, por que ordem, nem como as desfazer. A solução profissional são as **migrações**: cada alteração à base de dados é um ficheiro numerado, guardado no Git.

> **🧠 EM LINGUAGEM SIMPLES — migração e rollback**
>
> Imagina o livro de obras de uma casa: "janeiro, abrimos uma porta na cozinha; março, pintámos a sala". Quem chega depois sabe o que mudou e por que ordem. Uma **migração** é uma página desse livro, escrita para a base de dados. O **rollback** é o plano para desfazer uma obra que correu mal, como guardar a porta antiga até teres a certeza de que a nova fecha bem.
>
> **✅ O QUE PRECISAS DE RETER**
>
> - Cada alteração à base de dados = um ficheiro novo, numerado, no Git.
> - Antes de mudares a base de dados real, sabe como a desfazer.
>
> **🔍 COMO OS PROFISSIONAIS CHAMAM A ISTO:** *migração* (*database migration*) e *reversão* (*rollback*).

1.  No teu projeto, cria a pasta `supabase/migrations/`.
2.  Guarda o SQL do Passo 7.3 como `supabase/migrations/20261120090000_inicial.sql` (data e hora no início do nome, para ficarem por ordem).
3.  Cada alteração futura é um ficheiro **novo** (por exemplo, `…_adicionar_tamanhos.sql`). Nunca edites uma migração que já correu em produção.
4.  Para cada migração, escreve também o **plano de reversão** (*rollback*): o SQL que desfaz a alteração, ou a explicação de porque não se pode desfazer (por exemplo, apagar uma coluna apaga os dados).

Faz `git add`, `git commit` e `git push`, como no Passo 5. A Supabase CLI (Anexo opcional de pagamentos, A.3) consegue aplicar estas migrações automaticamente a cada ambiente; para já, basta que existam, estejam por ordem e estejam no Git.

> **ATENÇÃO À SEGURANÇA — antes de mudar a base de dados de produção**
>
> Faz uma cópia de segurança (no plano Pro do Supabase há cópias diárias; no plano grátis, exporta os dados), aplica a migração primeiro no ambiente de teste, repete os testes e só depois aplica em produção.

## Os testes de segurança da base de dados

> **🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS:** os testes de segurança da base de dados também se podem automatizar. O Anexo Técnico do site do livro (A4) inclui um script com 40 verificações (perfis, produtos, encomendas, duplicados, stock, admin e conta apagada) que corre o SQL do Passo 7 numa base de dados de teste.

## 10.7 Testes de ponta a ponta com o Playwright 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

1.  No terminal, dentro do projeto, instala o Playwright e o navegador que ele usa:

```bash
npm install -D @playwright/test
npx playwright install chromium
```

2.  Cria o ficheiro `playwright.config.js` na raiz do projeto:

```js
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:5173' },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
})
```

3.  Cria a pasta `e2e` e, dentro dela, o ficheiro `loja.spec.js`:

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

```js
import { test, expect } from '@playwright/test'

test('um visitante escolhe um vestido', async ({ page }) => {
  await page.goto('/')
  const vestido = page
    .getByRole('article')
    .filter({ hasText: 'Vestido azul' })
  await expect(vestido).toBeVisible()
  const botao = vestido.getByRole('button')
  await botao.click()
  await botao.click()
  await expect(botao).toHaveText('+ Adicionar (2)')
  // Sem sessão, a app pede o e-mail em vez de mostrar o cesto
  await expect(page.getByPlaceholder('O teu e-mail')).toBeVisible()
})

test('uma peça esgotada não se pode escolher', async ({ page }) => {
  await page.goto('/')
  const lenco = page
    .getByRole('article')
    .filter({ hasText: 'Lenço de seda' })
  await expect(lenco.getByRole('button')).toBeDisabled()
})

test('sem internet, a app avisa', async ({ page, context }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await context.setOffline(true)
  await expect(page.getByText('Sem ligação à internet')).toBeVisible()
})
```

4.  O Vitest também procura ficheiros `.spec.js` e ia tentar correr estes testes. Para o evitar, acrescenta isto ao `vite.config.js`: na primeira linha, `import { configDefaults } from 'vitest/config'`; dentro de `defineConfig({ ... })`, antes de `plugins`:

```js
  test: {
    // Os testes E2E (pasta e2e) são do Playwright, não do Vitest
    exclude: [...configDefaults.exclude, 'e2e/**'],
    coverage: { include: ['src/**'] },
  },
```

5.  Antes de correr, põe o stock do "Lenço de seda" a `0` no Table Editor do teu projeto **de teste** (o segundo teste precisa de uma peça esgotada). Depois corre `npx playwright test`.

**Resultado esperado:** `3 passed`. Se um teste falhar, o Playwright mostra o passo e o que encontrou no ecrã; `npx playwright show-report` abre o relatório. Validámos estes três testes com o código de referência do Passo 8 e o Playwright 1.65, num navegador Chrome real.

> **Atenção:** os testes E2E correm contra o projeto Supabase que estiver no `.env.local`. Usa sempre o projeto de teste, nunca o da loja real.

## 10.8 Medir a cobertura 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

1.  Instala o medidor: `npm install -D @vitest/coverage-v8`
2.  Corre `npx vitest run --coverage`.

No código de referência, o resultado mostra `regras.js` com 100% das linhas, mas só 83% dos **ramos** (*branches*: os caminhos de cada `if` e de cada `||`). O ramo que falta é o caso de uma peça que existe no catálogo mas não está no cesto. Acrescenta este teste a `src/regras.test.js`, dentro do `describe`:

```js
test('peças fora do cesto contam zero', () => {
  expect(totalDoCesto({ 1: 1 }, produtos)).toBe(45)
})
```

Corre de novo: `regras.js` fica com 100% em tudo. O total do projeto continua baixo (cerca de 12%), porque os ecrãs (`App.jsx`, `Cesto.jsx`…) são testados pelo Playwright e não pelo Vitest. É isto que a Missão 8 quer dizer com "a percentagem do projeto inteiro engana".

## 11.6 Testes automáticos em cada envio (GitHub Actions) 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

Com a publicação automática, cada `git push` vai para o ar. É por isso que convém que cada `git push` corra primeiro os testes. A isto chama-se **integração contínua** (*CI*); publicar automaticamente depois chama-se **entrega contínua** (*CD*).

1.  No teu projeto, cria o ficheiro `.github/workflows/testes.yml` com isto:

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

```yaml
name: Testes
on:
  push:
    branches: [main]
  pull_request:
jobs:
  testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx vitest run
      - run: npm run build
```

2.  Faz `git add`, `git commit` e `git push`.
3.  No GitHub, abre o separador **Actions**: vês os testes a correr. Verde quer dizer que passaram; vermelho, que algo falhou, e o GitHub diz em que passo.

Os testes no GitHub não precisam das chaves do Supabase, porque só testam `src/regras.js` e a compilação. **Não ponhas chaves no ficheiro `.yml`**: se um dia precisares, usa **Settings → Secrets and variables → Actions**. As versões das ações (`@v6`) mudam com o tempo: confirma a mais recente em [github.com/actions/checkout](https://github.com/actions/checkout).

> **🧠 EM LINGUAGEM SIMPLES — CI/CD**
>
> **CI** é um colega incansável que, sempre que entregas trabalho novo, corre todos os testes e avisa se algo se partiu. **CD** é esse colega a publicar a versão nova quando tudo está verde.
>
> **✅ O QUE PRECISAS DE RETER**
>
> - CI = testes automáticos em cada envio.
> - CD = publicação automática quando os testes passam.
> - Verde no separador **Actions** = pode seguir.
>
> **🔍 COMO OS PROFISSIONAIS CHAMAM A ISTO:** *Continuous Integration* e *Continuous Delivery/Deployment* (integração e entrega contínuas). O ficheiro `.yml` descreve um *workflow* (ou *pipeline*).

## Depois do lançamento: manter a app viva 🚀

*🚀 COMO FAZEM AS EQUIPAS PROFISSIONAIS — bónus: é assim que se trabalha numa empresa. Podes terminar o livro sem esta secção.*

*Uma app publicada é como uma loja aberta: precisa de manutenção todas as semanas, não só no dia da inauguração.*

![O Bryan cuida da app como de uma planta](./imagens/i22_manter.jpg)


Seis meses depois do lançamento, a app da boutique abriu numa segunda-feira com um aviso amarelo no painel do GitHub: 14 dependências desatualizadas, uma delas com uma falha de segurança conhecida. O Gabriel encolheu os ombros. — Bem-vindo à parte que ninguém filma.

## O plano de manutenção

| Tarefa | Frequência | Como |
|---|---|---|
| **Dependências** | Mensal (e logo que haja um alerta de segurança) | `npm outdated` para ver o que mudou; `npm audit` para falhas conhecidas; liga os alertas do **Dependabot** no GitHub (Settings → Code security). Atualiza uma coisa de cada vez e corre os testes |
| **Versões** | Em cada publicação | Numera as versões (1.0.0, 1.1.0, 1.1.1: grande, média, correção) e escreve no `CHANGELOG.md` o que mudou. No Git, marca a versão com `git tag v1.1.0` |
| **Cópias de segurança** | Diárias (automáticas no plano Pro) e antes de cada migração | Confirma que existem **e** que consegues restaurá-las: uma cópia que nunca foi testada é uma esperança, não uma cópia |
| **Migrações** | Em cada mudança à base de dados | Ficheiros numerados no Git, com plano de reversão (Passo 7.9, no site do livro) |
| **Rollback** | Quando uma versão corre mal | Na Cloudflare, volta à versão anterior do Worker (**Deployments**); no Git, `git revert`; na base de dados, a migração de reversão |
| **Registos (logs)** | Semanal | Sentry para erros (Passo 12); registos do Supabase (**Logs**) e da Cloudflare |
| **Monitorização** | Contínua | Um serviço gratuito de verificação de disponibilidade que te avisa se a app deixar de responder; alertas de gastos nos serviços pagos |
| **CI/CD** | Em cada envio | Testes no GitHub Actions (Passo 11.6, no site do livro) antes da publicação |
| **Ambientes** | Sempre | Local → teste → produção (Passo 7.8, no site do livro) |
| **Recuperação** | Ensaiar 2 vezes por ano | Plano de incidentes (Consulta 1, secção 8): quem faz o quê se a app cair ou houver uma fuga de dados |

## Ritual semanal (20 minutos)

- ☐ Ver os erros novos no Sentry e escolher um para corrigir.
- ☐ Ver se há alertas de segurança no GitHub.
- ☐ Confirmar que a cópia de segurança mais recente existe.
- ☐ Ver os gastos dos serviços pagos.
- ☐ Ler as mensagens dos clientes.

> **🧠 EM LINGUAGEM SIMPLES — Dependência**
>
> Uma **dependência** é código de outra pessoa que a tua app usa (o React, o supabase-js). Poupa-te meses de trabalho, mas também traz os bugs e as falhas de segurança dela. Atualizar dependências é como trocar os pneus: não é emocionante, mas é o que te mantém na estrada.
>
> **✅ O QUE PRECISAS DE RETER**
>
> - Dependência = código de outras pessoas dentro da tua app.
> - Atualiza uma de cada vez e corre os testes depois.
>
> **🔍 COMO OS PROFISSIONAIS CHAMAM A ISTO:** *dependências* (*dependencies*) ou *pacotes* (*packages*), que o npm instala.

Prompt para a manutenção mensal:

    Corre npm outdated e npm audit e explica-me o resultado em
    linguagem simples. Propõe a ordem das atualizações, uma de cada
    vez, começando pelas falhas de segurança. Para cada uma, diz o
    risco de partir algo e que testes devo correr depois.

## ✔ Checklist de manutenção

- ☐ O Dependabot está ligado.
- ☐ Tenho um `CHANGELOG.md` e as versões estão marcadas no Git.
- ☐ Já restaurei uma cópia de segurança, pelo menos uma vez, no ambiente de teste.
- ☐ Sei voltar à versão anterior da app em menos de 5 minutos.
- ☐ Tenho um plano de incidentes escrito.
