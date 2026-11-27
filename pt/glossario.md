# Glossário ilustrado completo

A versão completa do glossário, com comparações, exemplos da boutique, erros comuns e dicas.

[← Voltar ao início](../)

## Conteúdo complementar 4 — Glossário ilustrado

![A biblioteca das palavras do glossário](./imagens/i23_glossario.jpg)


Cada termo tem um ícone, uma explicação curta, uma comparação do dia a dia ("É como…"), o exemplo da boutique, o erro mais comum, uma dica prática e onde o encontras no livro (M = missão). Os termos estão agrupados por tema.

## Ideia e design

**💡 Vibe coding** · *Onde: M3, M11*  
Criar software descrevendo em linguagem natural o que queres e deixando uma IA escrever o código. **É como:** Encomendar um bolo descrevendo-o, sem o cozinhar. **Na boutique:** O Bryan pede ao C.A.L.V.I.N. o ecrã de produtos.  
⚠️ **Erro comum:** Achar que basta pedir e colar, sem rever nem testar.  
💡 **Dica:** Usa sempre o método: plano, passos pequenos, revisão e testes.

**💬 Prompt** · *Onde: M1*  
A instrução escrita que dás à IA. **É como:** O papel do pedido que entregas à cozinha. **Na boutique:** "Cria o ecrã do cesto com o total".  
⚠️ **Erro comum:** Escrever uma frase vaga e esperar o resultado certo.  
💡 **Dica:** Usa as cinco partes: objetivo, contexto, restrições, resultado e critério de feito.

**🎯 MVP** · *Onde: M1*  
Produto Mínimo Viável: a versão mais pequena que resolve o problema principal. **É como:** Uma bicicleta antes do carro: já te leva lá. **Na boutique:** Ver peças, encomendar e a avó receber a lista.  
⚠️ **Erro comum:** Pôr tudo na primeira versão.  
💡 **Dica:** Pergunta: qual é a única coisa que tem de funcionar para alguém pagar ou voltar?

**🧭 Fluxo** · *Onde: M2*  
O caminho do utilizador, ecrã a ecrã, até ao objetivo. **É como:** Um percurso desenhado num mapa. **Na boutique:** Entrada → Produtos → Cesto → Confirmação.  
⚠️ **Erro comum:** Desenhar ecrãs sem saber o caminho entre eles.  
💡 **Dica:** Desenha primeiro as setas, depois os ecrãs.

**✏️ Wireframe** · *Onde: M2*  
Esboço só com caixas, sem cores. **É como:** A planta de uma casa a lápis. **Na boutique:** Retângulos onde vão a foto e o preço.  
⚠️ **Erro comum:** Começar logo pelas cores e pelos tipos de letra.  
💡 **Dica:** Caixas cinzentas primeiro: a estrutura decide-se antes do estilo.

**🖼️ Mockup** · *Onde: M2*  
O desenho final, com cores e textos. **É como:** O desenho pintado do arquiteto. **Na boutique:** Azul-noite e dourado no Figma.  
⚠️ **Erro comum:** Mostrar o mockup como se fosse a app pronta.  
💡 **Dica:** Diz sempre a quem testa que é só uma imagem.

**👆 Protótipo** · *Onde: M2*  
Mockup em que se pode carregar como numa app. **É como:** Um andar-modelo onde se pode entrar. **Na boutique:** A avó testa no Figma sem ajuda.  
⚠️ **Erro comum:** Gastar semanas no protótipo.  
💡 **Dica:** Um protótipo serve para aprender depressa: horas, não semanas.

**🧑‍💻 UX** · *Onde: M2*  
A experiência de quem usa a app: se percebe, se se perde, se desiste. **É como:** O conforto de uma cadeira, não só o aspeto. **Na boutique:** As 5 Leis de UX aplicadas ao cesto.  
⚠️ **Erro comum:** Confundir UX com "ficar bonito".  
💡 **Dica:** Mede a UX pelo tempo que alguém demora a fazer a tarefa principal.

**👉 CTA** · *Onde: M4*  
O botão da ação principal de um ecrã. **É como:** A placa "Entrada" de uma loja. **Na boutique:** "Ver cesto (2)".  
⚠️ **Erro comum:** Pôr três botões principais no mesmo ecrã.  
💡 **Dica:** Um ecrã, uma ação principal, com um verbo claro.

## Construir

**🦸 Front end** · *Onde: M4*  
O que o utilizador vê e toca (o fato do herói). **É como:** A montra e o balcão da loja. **Na boutique:** Os ecrãs React.  
⚠️ **Erro comum:** Confiar em validações feitas só no ecrã.  
💡 **Dica:** O front end ajuda; o servidor decide.

**🧪 Back end** · *Onde: M5*  
Lógica, regras e dados no servidor (o laboratório). **É como:** O armazém e o escritório atrás da loja. **Na boutique:** O Supabase.  
⚠️ **Erro comum:** Pôr regras de negócio no telemóvel do cliente.  
💡 **Dica:** Preços, stock e permissões vivem sempre no back end.

**📡 API** · *Onde: M5*  
O comunicador entre front end e back end. **É como:** Um empregado que leva os pedidos entre a sala e a cozinha. **Na boutique:** O pedido "dá-me as peças ativas".  
⚠️ **Erro comum:** Pensar que a API decide sozinha o que é seguro.  
💡 **Dica:** A API só faz o que o laboratório deixa: GRANT e RLS.

**🧩 Componente** · *Onde: M4*  
Uma peça reutilizável do ecrã. **É como:** Uma peça de LEGO que reutilizas. **Na boutique:** `Cesto.jsx`, `Admin.jsx`.  
⚠️ **Erro comum:** Fazer um componente gigante que faz tudo.  
💡 **Dica:** Se não o consegues descrever numa frase, divide-o.

**📸 Commit** · *Onde: M4*  
Fotografia do código num momento que funciona. **É como:** Um ponto de gravação num jogo. **Na boutique:** "Grelha de produtos com dados falsos".  
⚠️ **Erro comum:** Fazer commits enormes com a mensagem "alterações".  
💡 **Dica:** Um commit por mudança, com uma mensagem que diz o quê e porquê.

**📚 Repositório** · *Onde: M4*  
A pasta do projeto com todo o histórico de commits. **É como:** Um álbum com todas as versões guardadas. **Na boutique:** `boutique-leila` no GitHub.  
⚠️ **Erro comum:** Pôr o repositório público com chaves lá dentro.  
💡 **Dica:** Confirma o `.gitignore` antes do primeiro `git push`.

**🌿 Git** · *Onde: M4*  
Uma ferramenta que regista todas as versões do teu código. **É como:** Uma máquina do tempo para o teu projeto. **Na boutique:** `git commit` depois de cada funcionalidade.  
⚠️ **Erro comum:** Ter medo de experimentar porque pode estragar.  
💡 **Dica:** Faz commit quando funciona; depois podes sempre voltar.

**🧾 JSON** · *Onde: Passo 5*  
Um formato de texto para enviar dados entre programas. **É como:** Um formulário de entrega que todos sabem ler. **Na boutique:** `package.json`; o cesto enviado a `criar_encomenda`.  
⚠️ **Erro comum:** Esquecer as aspas duplas ou deixar uma vírgula no fim.  
💡 **Dica:** Valida o JSON num verificador antes de culpar o código.

**🤖 Agente de programação** · *Onde: M3, M11*  
IA que trabalha dentro do projeto: lê, escreve, testa e faz commits. **É como:** Um construtor que trabalha na obra, não só dá conselhos. **Na boutique:** O Claude Code.  
⚠️ **Erro comum:** Deixar o agente mudar tudo sem ver o que mudou.  
💡 **Dica:** Lê sempre a lista de alterações antes de aceitar.

**📋 CLAUDE.md** · *Onde: M11*  
O briefing permanente que o agente lê sempre. **É como:** A ficha da missão colada na parede. **Na boutique:** As regras invioláveis da boutique.  
⚠️ **Erro comum:** Escrevê-lo uma vez e nunca mais o atualizar.  
💡 **Dica:** Cada erro repetido da IA vira uma linha nova no CLAUDE.md.

**🌀 Alucinação** · *Onde: M11*  
Quando a IA inventa algo com toda a confiança. **É como:** Um colega que dá um palpite com voz segura. **Na boutique:** Uma função de biblioteca que não existe.  
⚠️ **Erro comum:** Acreditar numa função ou opção só porque a IA a mencionou.  
💡 **Dica:** Confirma na documentação oficial ou corre um teste.

**🪙 Token** · *Onde: M12*  
Pedaço de texto que a IA lê ou escreve; é a unidade que se paga. **É como:** O metro cúbico da fatura da água. **Na boutique:** O custo de cada pergunta ao assistente.  
⚠️ **Erro comum:** Colar ficheiros enormes sem necessidade.  
💡 **Dica:** Dá só os ficheiros que importam; conversas longas gastam mais.

**🧮 Algoritmo** · *Onde: Treino*  
Sequência de passos sem ambiguidade que resolve um problema. **É como:** Uma receita seguida à letra. **Na boutique:** "Confirmar stock, calcular total, gravar".  
⚠️ **Erro comum:** Começar a escrever sem saber os passos.  
💡 **Dica:** Escreve os passos em português antes de pedir código.

**📦 Variável / constante** · *Onde: Treino*  
Caixa com nome que guarda um valor; a constante não muda. **É como:** Uma caixa com etiqueta / uma caixa selada. **Na boutique:** `let pecasNoCesto`, `const MOEDA`.  
⚠️ **Erro comum:** Usar `let` em tudo, mesmo no que não muda.  
💡 **Dica:** Começa por `const`; muda para `let` só quando precisares.

**🔀 Condição** · *Onde: Treino*  
Pergunta de sim ou não que decide o caminho (`if`). **É como:** "Se chover, levo guarda-chuva". **Na boutique:** "Se o pedido for maior do que o stock, avisa".  
⚠️ **Erro comum:** Usar `=` (guardar) em vez de `===` (comparar).  
💡 **Dica:** Lê `===` em voz alta como "é igual a".

**🔁 Ciclo** · *Onde: Treino*  
Repetir passos para cada elemento ou enquanto algo for verdade. **É como:** Pôr um prato para cada pessoa. **Na boutique:** Somar o preço de cada peça do cesto.  
⚠️ **Erro comum:** Um ciclo que nunca acaba.  
💡 **Dica:** Confirma o que muda em cada volta e quando para.

**🧩 Função** · *Onde: Treino*  
Bloco de código com nome que recebe dados e devolve um resultado. **É como:** Uma receita com nome. **Na boutique:** `totalDoCesto(cesto, produtos)`.  
⚠️ **Erro comum:** Funções que fazem cinco coisas diferentes.  
💡 **Dica:** Uma função, uma tarefa, um nome que a descreve.

**🟨 JavaScript** · *Onde: Treino*  
A língua de programação que os navegadores percebem. **É como:** A língua comum de todos os navegadores. **Na boutique:** Todo o código da app da boutique.  
⚠️ **Erro comum:** Achar que é preciso dominá-lo para fazer vibe coding.  
💡 **Dica:** Basta conseguir lê-lo: a IA escreve, tu verificas.

**🟢 Node.js** · *Onde: Passo 1*  
Programa que corre JavaScript fora do navegador, no teu computador. **É como:** O motor da oficina. **Na boutique:** Cria, testa e constrói a app.  
⚠️ **Erro comum:** Instalar uma versão antiga.  
💡 **Dica:** Instala a versão LTS e confirma com `node --version`.

**📦 npm** · *Onde: Passo 1*  
O programa que instala as peças da app e corre os comandos do projeto. **É como:** O armazém de peças e o quadro de comandos da oficina. **Na boutique:** `npm install`, `npm run dev`, `npm test`.  
⚠️ **Erro comum:** Instalar pacotes que a IA sugeriu sem verificar.  
💡 **Dica:** Antes de instalar, confirma o nome exato e quantas pessoas o usam.

**⌨️ Terminal** · *Onde: Passo 1*  
Janela onde escreves comandos em texto ao computador. **É como:** Uma conversa escrita com o computador. **Na boutique:** `node --version`.  
⚠️ **Erro comum:** Correr comandos copiados sem perceber o que fazem.  
💡 **Dica:** Pede à IA que explique o comando antes de o correres.

**🖥️ Consola** · *Onde: Treino*  
Janela do navegador onde escreves uma instrução e vês logo a resposta. **É como:** Uma conversa por mensagens com o navegador. **Na boutique:** F12 → **Console**.  
⚠️ **Erro comum:** Ignorar as mensagens vermelhas.  
💡 **Dica:** A primeira mensagem vermelha costuma dizer a causa.

**📋 Lista / objeto** · *Onde: Treino*  
Vários valores por ordem / informação sobre a mesma coisa, cada parte com um nome. **É como:** Uma lista de compras / uma ficha. **Na boutique:** `['S', 'M', 'L']` / `{ nome, preco }`.  
⚠️ **Erro comum:** Esquecer que a primeira posição é a 0.  
💡 **Dica:** `lista[0]` é o primeiro; `lista.length - 1` é o último.

**🧰 Framework** · *Onde: M3*  
Estrutura completa para construir apps: traz as peças e a organização. **É como:** Uma casa pré-fabricada, com planta. **Na boutique:** Next.js, Flutter.  
⚠️ **Erro comum:** Chamar "framework" a qualquer ferramenta.  
💡 **Dica:** Biblioteca = peças; framework = peças e planta.

**⚛️ React** · *Onde: M3, Passo 6*  
Biblioteca de interface: constrói os ecrãs de apps web. **É como:** Peças de LEGO para ecrãs. **Na boutique:** `Cesto.jsx`.  
⚠️ **Erro comum:** Pôr tudo no mesmo ficheiro `App.jsx`.  
💡 **Dica:** Um componente por ficheiro, com nome claro.

**🐞 Depuração** · *Onde: Treino*  
Encontrar e corrigir a causa de um bug, com método. **É como:** O trabalho de um detetive. **Na boutique:** Reproduzir, ler o erro, isolar, testar uma hipótese.  
⚠️ **Erro comum:** Mudar várias coisas ao mesmo tempo.  
💡 **Dica:** Muda uma coisa de cada vez e testa.

## Dados e segurança

**🗄️ Base de dados / tabela** · *Onde: M5*  
O arquivo de informação / uma gaveta desse arquivo. **É como:** Um arquivo / uma gaveta. **Na boutique:** A tabela `produtos`.  
⚠️ **Erro comum:** Guardar a mesma informação em duas tabelas.  
💡 **Dica:** Uma informação, um sítio; as relações ligam o resto.

**🧮 SQL** · *Onde: M5*  
A linguagem para pedir dados a uma base de dados ou alterá-los. **É como:** Pedir ao arquivista com uma frase exata. **Na boutique:** `select * from produtos`.  
⚠️ **Erro comum:** Colar SQL de um tutorial antigo sem o ler.  
💡 **Dica:** Lê cada bloco e confirma a explicação por baixo.

**🐘 PostgreSQL** · *Onde: M5*  
O sistema de base de dados em que o Supabase assenta. **É como:** A marca do arquivo. **Na boutique:** Cada projeto Supabase é uma base de dados PostgreSQL.  
⚠️ **Erro comum:** Pensar que é diferente do "SQL" dos tutoriais.  
💡 **Dica:** O PostgreSQL fala SQL, com algumas extensões próprias.

**🔗 Relação** · *Onde: M5*  
Ligação entre fichas de gavetas diferentes. **É como:** Uma nota numa ficha a dizer "ver a outra gaveta". **Na boutique:** Um item aponta para uma encomenda e um produto.  
⚠️ **Erro comum:** Guardar o nome do cliente em cada encomenda.  
💡 **Dica:** Guarda o `id` do cliente e liga as tabelas.

**🏢 BaaS** · *Onde: M5*  
Back end pronto a usar, alugado. **É como:** Alugar uma cozinha equipada em vez de a construir. **Na boutique:** Supabase, Firebase.  
⚠️ **Erro comum:** Achar que o BaaS trata da segurança sozinho.  
💡 **Dica:** Tu continuas a escrever as regras: GRANT e RLS.

**🚪 GRANT** · *Onde: M6*  
Permissão que define que portas existem para cada tipo de visitante. **É como:** A lista de portas que cada chave abre. **Na boutique:** O cliente pode ler encomendas, mas não as criar diretamente.  
⚠️ **Erro comum:** Dar todas as permissões "para funcionar".  
💡 **Dica:** Dá só o que cada papel precisa; tira o resto.

**🔒 RLS** · *Onde: M6*  
Regras que decidem, linha a linha, quem pode ler ou alterar. **É como:** Um segurança que confere cada ficha com o teu nome. **Na boutique:** Cada cliente só vê as suas encomendas.  
⚠️ **Erro comum:** Criar uma tabela e esquecer-se da RLS.  
💡 **Dica:** Prova sempre com duas contas de teste.

**🪪 Autenticação** · *Onde: M6*  
Provar quem és. **É como:** Mostrar o cartão de cidadão à porta. **Na boutique:** Entrar com o link enviado por e-mail.  
⚠️ **Erro comum:** Confundir "quem és" com "o que podes fazer".  
💡 **Dica:** Autenticação = bilhete; autorização = sala onde podes entrar.

**🎟️ Autorização** · *Onde: M6*  
Decidir o que podes fazer depois de entrar. **É como:** A pulseira que diz em que zonas podes entrar. **Na boutique:** Só a avó pode mudar o estado de uma encomenda.  
⚠️ **Erro comum:** Esconder botões e achar que isso protege.  
💡 **Dica:** Esconder um botão não é proibir: a regra vive no servidor.

**🛎️ Função no servidor (RPC)** · *Onde: M5, Passo 7*  
Um "balcão" que faz uma operação inteira segundo as regras. **É como:** Um balcão: tu pedes, os funcionários fazem segundo as regras. **Na boutique:** `criar_encomenda`.  
⚠️ **Erro comum:** Fazer as regras importantes no telemóvel.  
💡 **Dica:** O que envolve dinheiro ou stock passa por uma função no servidor.

**⚛️ Transação** · *Onde: Passo 7*  
Um grupo de operações que corre tudo ou nada. **É como:** Uma transferência bancária: passa toda ou não passa. **Na boutique:** Encomenda, itens e stock gravados juntos.  
⚠️ **Erro comum:** Gravar a encomenda e o stock em passos separados.  
💡 **Dica:** Tudo o que tem de acontecer junto vai numa só transação.

**🔁 Idempotência** · *Onde: M8*  
Repetir uma operação dá o mesmo resultado que fazê-la uma vez. **É como:** O botão do elevador: carregar dez vezes chama um elevador. **Na boutique:** Dez cliques, uma encomenda.  
⚠️ **Erro comum:** Achar que um clique duplo "nunca acontece".  
💡 **Dica:** Usa uma chave única por pedido importante.

**🔑 Chave publishable / secret** · *Onde: M6*  
A chave pública que vai na app / a chave secreta que só vive no servidor. **É como:** A morada da loja / o código do cofre. **Na boutique:** `sb_publishable_...` / `sb_secret_...`.  
⚠️ **Erro comum:** Pôr a chave secreta no front end.  
💡 **Dica:** No telemóvel, só a chave publishable.

**🌱 Variável de ambiente** · *Onde: M6*  
Um valor guardado fora do código. **É como:** Um papel guardado na gaveta, não escrito na parede. **Na boutique:** `VITE_SUPABASE_URL` no `.env.local`.  
⚠️ **Erro comum:** Fazer commit do `.env.local`.  
💡 **Dica:** Confirma que o `.gitignore` o lista antes do primeiro commit.

**📲 2FA** · *Onde: M6*  
Password mais um código, para entrar numa conta. **É como:** Uma chave mais um código enviado para o telemóvel. **Na boutique:** Ligado no GitHub e no Supabase.  
⚠️ **Erro comum:** Ligar o 2FA e não guardar os códigos de recuperação.  
💡 **Dica:** Guarda os códigos fora do telemóvel.

**👤 Titular** · *Onde: M7*  
A pessoa a quem a conta pertence e que responde por ela. **É como:** O nome que está no contrato. **Na boutique:** A Showriana, na conta do Claude: é a titular e é quem opera o Claude Code.  
⚠️ **Erro comum:** Criar a conta em nome de um menor.  
💡 **Dica:** As contas ficam em nome de um adulto responsável.

**🔑 Privilégio mínimo** · *Onde: M6*  
Dar a cada pessoa ou chave só as permissões de que precisa. **É como:** A funcionária da caixa não tem a chave do cofre. **Na boutique:** O cliente não tem porta para mudar preços.  
⚠️ **Erro comum:** Dar acesso de administrador a toda a gente.  
💡 **Dica:** Cada pessoa recebe só o que precisa para o seu trabalho.

**🎫 Sessão** · *Onde: M6, Passo 8*  
O período em que estás "com a conta aberta" depois de entrares. **É como:** A pulseira de um festival, válida até expirar. **Na boutique:** Entrar com o link mágico.  
⚠️ **Erro comum:** Nunca carregar em Sair num computador partilhado.  
💡 **Dica:** Sessões têm prazo; em computadores partilhados, sai sempre.

**🛡️ SECURITY DEFINER** · *Onde: Passo 7*  
Função que corre com as permissões de quem a criou, não de quem a chama. **É como:** A pessoa ao balcão que tem a chave do armazém. **Na boutique:** `criar_encomenda`.  
⚠️ **Erro comum:** Usá-lo sem validar quem pede.  
💡 **Dica:** Dentro da função, confirma `auth.uid()` antes de tudo.

**🔔 Trigger** · *Onde: Passo 7*  
Regra que a base de dados corre sozinha quando algo acontece. **É como:** O sensor que acende a luz da escada. **Na boutique:** Só deixa o estado da encomenda andar para a frente.  
⚠️ **Erro comum:** Pôr lógica demasiado complexa num trigger.  
💡 **Dica:** Triggers curtos, para regras que nunca podem falhar.

**🗓️ Restrição de exclusão** · *Onde: Laboratório*  
Regra da base de dados que recusa intervalos que se sobrepõem. **É como:** A agenda de uma sala que recusa marcações em duplicado. **Na boutique:** Projeto do barbeiro.  
⚠️ **Erro comum:** Confiar no ecrã para impedir marcações duplicadas.  
💡 **Dica:** Deixa a base de dados recusar a sobreposição.

**🔊 Leitor de ecrã** · *Onde: M2*  
Programa que lê em voz alta o que aparece no ecrã. **É como:** Alguém que te lê o jornal. **Na boutique:** TalkBack, VoiceOver.  
⚠️ **Erro comum:** Botões só com ícone e sem nome.  
💡 **Dica:** Dá um nome a cada botão (`aria-label`) e testa com o leitor de ecrã.

**🖼️ Texto alternativo** · *Onde: M2*  
Descrição de uma imagem, lida pelo leitor de ecrã. **É como:** A legenda de uma fotografia. **Na boutique:** "Vestido azul de algodão".  
⚠️ **Erro comum:** Escrever "imagem" ou "foto" no texto alternativo.  
💡 **Dica:** Descreve o que interessa: "Vestido azul de algodão".

**♿ WCAG** · *Onde: M2*  
Diretrizes internacionais de acessibilidade do W3C. **É como:** As rampas e os corrimãos de um edifício. **Na boutique:** Contraste de 4,5:1, texto alternativo nas fotos.  
⚠️ **Erro comum:** Achar que é só para pessoas com deficiência.  
💡 **Dica:** Contraste e letra grande ajudam toda a gente ao sol.

## Ligar à cidade

**🏰 Alojamento** · *Onde: M7*  
O computador onde a app vive 24 horas por dia. **É como:** Alugar o espaço da loja. **Na boutique:** Cloudflare Workers.  
⚠️ **Erro comum:** Escolher pelo preço mais baixo sem ver os limites.  
💡 **Dica:** Lê os limites do plano grátis e o que acontece quando os passas.

**🪧 Domínio** · *Onde: M7*  
O endereço da app na internet. **É como:** A morada da loja na rua. **Na boutique:** boutiqueleila.com.  
⚠️ **Erro comum:** Deixar o domínio expirar.  
💡 **Dica:** Liga a renovação automática e um lembrete no calendário.

**🔐 HTTPS** · *Onde: M7*  
Ligação cifrada, com o cadeado no navegador. **É como:** Um envelope fechado em vez de um postal. **Na boutique:** Grátis na Cloudflare.  
⚠️ **Erro comum:** Achar que HTTPS torna a app segura.  
💡 **Dica:** HTTPS protege o caminho; a RLS protege os dados.

**🚀 Deploy** · *Onde: M7*  
Pôr uma versão nova online. **É como:** Abrir as portas com a montra nova. **Na boutique:** Cada `git push` publica a app.  
⚠️ **Erro comum:** Publicar sem correr os testes.  
💡 **Dica:** `npm test` antes de cada deploy.

**✉️ SMTP** · *Onde: Passo 7*  
O "correio" que envia os e-mails da app. **É como:** Os correios. **Na boutique:** Resend, ligado ao Supabase.  
⚠️ **Erro comum:** Usar o e-mail de testes do Supabase em produção.  
💡 **Dica:** Para clientes reais, liga um serviço de e-mail próprio.

**📞 Webhook** · *Onde: M7*  
Aviso automático de um serviço para outro. **É como:** Uma campainha que outro serviço toca. **Na boutique:** "A encomenda 112 está paga".  
⚠️ **Erro comum:** Acreditar em qualquer aviso que chega.  
💡 **Dica:** Confirma sempre a assinatura do aviso.

**⚙️ Edge Function** · *Onde: Anexo de pagamentos*  
Pequeno programa que corre no servidor do Supabase. **É como:** Um pequeno escritório nas instalações do fornecedor. **Na boutique:** `stripe-webhook` (anexo de pagamentos).  
⚠️ **Erro comum:** Pôr segredos no código da função.  
💡 **Dica:** Os segredos vão nas variáveis da Edge Function.

**📱 PWA** · *Onde: M3*  
App web que se instala no ecrã sem passar por uma loja. **É como:** Uma loja que cabe no bolso, sem passar pela loja de apps. **Na boutique:** A app da boutique.  
⚠️ **Erro comum:** Prometer que funciona tudo sem rede.  
💡 **Dica:** Sem rede, só funciona o que ficou em cache.

**🧾 Manifesto** · *Onde: M3, Passo 9*  
Ficheiro com o nome, as cores e os ícones da PWA. **É como:** O cartão de identidade da app. **Na boutique:** `manifest.webmanifest`.  
⚠️ **Erro comum:** Esquecer os ícones ou o nome curto.  
💡 **Dica:** Confirma no Chrome: F12 → Application → Manifest.

**🗃️ Service worker / cache** · *Onde: Passo 9*  
Programa que guarda a "casca" da app no telemóvel. **É como:** Uma mochila com o essencial para quando não há rede. **Na boutique:** A app abre sem rede, mas não encomenda.  
⚠️ **Erro comum:** Esquecer que os utilizadores ficam com a versão antiga.  
💡 **Dica:** Mostra um aviso "Há uma versão nova" com botão para atualizar.

**🎭 Ícone adaptável (maskable)** · *Onde: Passo 9*  
Ícone com margem para o Android o recortar sem cortar o desenho. **É como:** Uma fotografia com margem para se poder recortar. **Na boutique:** `icon-maskable-512.png`.  
⚠️ **Erro comum:** Usar um ícone com texto perto das bordas.  
💡 **Dica:** Mantém o desenho dentro do círculo central.

## Testar e crescer

**🐞 Bug** · *Onde: M8*  
Comportamento diferente do esperado. **É como:** Um duende dentro da máquina. **Na boutique:** Encomendar -5 camisolas.  
⚠️ **Erro comum:** Corrigir sem saber reproduzir o erro.  
💡 **Dica:** Primeiro reproduz, depois corrige, depois testa.

**✅ Teste automático** · *Onde: M8*  
Código que verifica outro código. **É como:** Um detetor de fumo que verifica sozinho. **Na boutique:** `npm test`.  
⚠️ **Erro comum:** Escrever testes que nunca falham.  
💡 **Dica:** Estraga o código de propósito e confirma que o teste falha.

**🧑‍🤝‍🧑 Beta fechado** · *Onde: M8*  
Versão para um grupo pequeno antes do lançamento. **É como:** Um ensaio geral com amigos. **Na boutique:** 15 clientes durante duas semanas.  
⚠️ **Erro comum:** Convidar só amigos que dizem que está tudo ótimo.  
💡 **Dica:** Escolhe pessoas do teu público e observa-as a usar a app.

**📈 Retenção** · *Onde: M10*  
Percentagem de pessoas que voltam à app. **É como:** Clientes habituais que voltam à loja. **Na boutique:** Quantos encomendam outra vez ao fim de 7 dias.  
⚠️ **Erro comum:** Olhar só para downloads.  
💡 **Dica:** Mede quem volta ao fim de 7 e de 30 dias.

**🪜 Funil** · *Onde: Passo 12*  
Os passos até à ação principal, e quantos chegam a cada um. **É como:** Um funil: entram muitos em cima, saem menos em baixo. **Na boutique:** App aberta → peça adicionada → encomenda.  
⚠️ **Erro comum:** Medir demasiados passos de uma vez.  
💡 **Dica:** Mede 3 a 5 passos do caminho principal.

**📊 Analítica** · *Onde: M10, Passo 12*  
Contar o que as pessoas fazem na app, sem saber quem são. **É como:** O contador à porta da loja. **Na boutique:** Quantos abrem o cesto e quantos encomendam.  
⚠️ **Erro comum:** Guardar e-mails ou nomes nos eventos.  
💡 **Dica:** Eventos sem dados pessoais; agregados chegam.

**📓 Logs / monitorização** · *Onde: Passo 12*  
O registo do que aconteceu / um alarme quando algo corre mal. **É como:** O diário de bordo / o detetor de fumo. **Na boutique:** Sentry e registos do Supabase.  
⚠️ **Erro comum:** Escrever passwords ou moradas nos logs.  
💡 **Dica:** Regista o quê e onde; nunca quem, em detalhe.

**🧪 Teste unitário / de integração** · *Onde: M8, Passo 10*  
Verifica uma peça sozinha / verifica várias peças a trabalhar juntas. **É como:** Provar um ingrediente / provar o prato. **Na boutique:** `totalDoCesto()` / encomenda completa.  
⚠️ **Erro comum:** Testar só peças sozinhas.  
💡 **Dica:** Junta sempre um teste que prova as peças a trabalhar juntas.

**🛡️ OWASP Top 10** · *Onde: M6*  
Lista dos dez riscos mais graves das aplicações web, feita por uma comunidade internacional. **É como:** O top 10 dos assaltos mais comuns, para saberes o que trancar. **Na boutique:** Controlo de acesso falhado → RLS.  
⚠️ **Erro comum:** Tentar decorar os dez riscos.  
💡 **Dica:** Pergunta em cada ecrã: quem pode ver isto e quem pode mudar isto?

**💉 Injeção** · *Onde: M6*  
Texto do utilizador que o sistema confunde com uma ordem. **É como:** Um bilhete na caixa de sugestões que diz "abre o cofre". **Na boutique:** Parâmetros em vez de texto colado no SQL.  
⚠️ **Erro comum:** Juntar texto do utilizador ao SQL.  
💡 **Dica:** Dados sempre em parâmetros.

**🚦 Rate limiting** · *Onde: M6*  
Limitar quantos pedidos alguém pode fazer num certo tempo. **É como:** O porteiro que conta quem entra. **Na boutique:** Um link mágico por minuto.  
⚠️ **Erro comum:** Achar que só os bancos precisam disto.  
💡 **Dica:** Qualquer formulário público pode ser atacado à força.

**🧱 CSP** · *Onde: M6, Passo 10.9*  
Cabeçalho que diz ao navegador de onde a página pode carregar código e para onde pode enviar dados. **É como:** A lista de convidados da página. **Na boutique:** `public/_headers`.  
⚠️ **Erro comum:** Resolver um erro de CSP com `*`.  
💡 **Dica:** Acrescenta só o endereço bloqueado, só na diretiva certa.

**🔺 Pirâmide de testes** · *Onde: M8*  
Muitos testes pequenos, alguns médios, poucos grandes. **É como:** Provar ingredientes, depois pratos, por fim um jantar inteiro. **Na boutique:** Vitest → SQL → Playwright.  
⚠️ **Erro comum:** Pirâmide invertida: muitos E2E, poucos unitários.  
💡 **Dica:** Muitos testes rápidos na base, poucos lentos no topo.

**🤖 Playwright** · *Onde: M8, Passo 10.7 (site)*  
Ferramenta que usa a app num navegador como uma pessoa, para a testar. **É como:** Um cliente-robô que nunca se cansa. **Na boutique:** Escolher um vestido e ver o cesto.  
⚠️ **Erro comum:** Testar com a base de dados real.  
💡 **Dica:** Usa sempre o projeto de teste.

**📏 Cobertura de código** · *Onde: M8, Passo 10.8 (site)*  
Percentagem do código por onde os testes passaram. **É como:** As salas de um museu que o vigilante já visitou. **Na boutique:** `regras.js` a 100%.  
⚠️ **Erro comum:** Perseguir os 100%.  
💡 **Dica:** Procura cerca de 80% e quase 100% nas regras de dinheiro e stock.

**🏁 Condição de corrida** · *Onde: M8, Passo 10.3*  
Erro que só aparece quando duas ações acontecem ao mesmo tempo. **É como:** Duas pessoas a pagar o último artigo na mesma caixa. **Na boutique:** O teste da última peça.  
⚠️ **Erro comum:** Testar só com uma pessoa de cada vez.  
💡 **Dica:** Simula duas compras ao mesmo tempo (Passo 10.3).

**🍪 Consentimento** · *Onde: M10*  
Autorização do utilizador antes de guardar dados de analítica. **É como:** Bater à porta antes de entrar. **Na boutique:** O aviso antes do PostHog.  
⚠️ **Erro comum:** Ligar a analítica antes de perguntar.  
💡 **Dica:** Pergunta primeiro, com uma opção de recusar tão fácil como a de aceitar.

**⚖️ Lei de proteção de dados** · *Onde: M9*  
Lei que regula como se recolhem e guardam dados pessoais; varia por país (por exemplo, RGPD na UE, LGPD no Brasil, CCPA na Califórnia). **É como:** O livro de regras para os dados dos outros. **Na boutique:** Direito a apagar a conta.  
⚠️ **Erro comum:** Achar que as regras não se aplicam a apps pequenas.  
💡 **Dica:** Recolhe só o necessário e diz para quê.

**💶 Impostos sobre vendas / câmbio** · *Onde: M12*  
Imposto sobre o que compras (IVA, VAT, GST, *sales tax*) / preço de uma moeda noutra. **É como:** O imposto no talão / a taxa da casa de câmbio. **Na boutique:** 20 USD + impostos do teu país; 25 USD convertidos pelo banco.  
⚠️ **Erro comum:** Esquecer as taxas e o câmbio nas contas.  
💡 **Dica:** Calcula o preço final com as taxas e confirma com um contabilista.

**☁️ SaaS** · *Onde: M12*  
Software que alugas pela internet, por assinatura, em vez de o instalares. **É como:** Alugar um carro em vez de o comprar. **Na boutique:** Supabase, Cloudflare e Claude pagam-se por mês.  
⚠️ **Erro comum:** Cobrar mensalmente sem dar valor todos os meses.  
💡 **Dica:** Cada mês, o cliente tem de sentir que vale a pena.

**🔁 Teste de regressão** · *Onde: M8*  
Repetir os mesmos testes para confirmar que nada se partiu. **É como:** Revistar a mochila antes de cada viagem. **Na boutique:** Os 10 Testes Que Faço Sempre.  
⚠️ **Erro comum:** Só testar a funcionalidade nova.  
💡 **Dica:** Corre todos os testes, não só os novos.

**📆 DAU / MAU** · *Onde: M10*  
Pessoas diferentes que usam a app num dia / num mês. **É como:** Clientes que entram na loja hoje / este mês. **Na boutique:** 40 por dia, 300 por mês.  
⚠️ **Erro comum:** Comparar DAU de apps com usos diferentes.  
💡 **Dica:** Compara contigo mesmo, semana a semana.

**🪣 Churn** · *Onde: M10*  
Percentagem de utilizadores que desistem num período. **É como:** O furo do balde. **Na boutique:** 10 de 200 assinantes cancelaram: 5%.  
⚠️ **Erro comum:** Ignorar quem sai em silêncio.  
💡 **Dica:** Pergunta a quem cancela porquê, numa só pergunta.

**🎯 Conversão** · *Onde: M10*  
De quem chega a um passo, quantos fazem a ação seguinte. **É como:** Quem entra na loja e compra. **Na boutique:** 50 encomendas em 500 visitas: 10%.  
⚠️ **Erro comum:** Medir só o fim do funil.  
💡 **Dica:** Mede cada passo para saberes onde se perdem.

**🏷️ White label** · *Onde: Bónus*  
Um produto vendido com a marca de cada cliente. **É como:** Gelado de marca do supermercado feito por outra fábrica. **Na boutique:** A app da boutique para a florista e o barbeiro.  
⚠️ **Erro comum:** Vender a mesma app sem a personalizar.  
💡 **Dica:** Prepara cores, logótipo e textos para trocar facilmente.

**🧪 Teste ponta a ponta (E2E)** · *Onde: M8*  
Teste que faz a tarefa inteira como um utilizador. **É como:** Um cliente-mistério. **Na boutique:** Entrar, encomendar e ver a encomenda.  
⚠️ **Erro comum:** Escrever E2E para tudo.  
💡 **Dica:** Só os caminhos principais: ver, escolher, encomendar.

**🏗️ Ambiente de teste (staging)** · *Onde: Passo 7*  
Cópia do sistema real, com dados falsos, para ensaiar. **É como:** O ensaio geral antes da estreia. **Na boutique:** Um segundo projeto Supabase.  
⚠️ **Erro comum:** Testar no projeto da loja real.  
💡 **Dica:** Um projeto para testar, outro para clientes.

**🗂️ Migração / rollback** · *Onde: Passo 7*  
Ficheiro numerado com uma alteração à base de dados / desfazer uma alteração. **É como:** A planta de cada obra / desfazer a obra. **Na boutique:** `…_inicial.sql` e o seu plano de reversão.  
⚠️ **Erro comum:** Mudar a base de dados à mão no painel.  
💡 **Dica:** Cada mudança é um ficheiro de migração no Git.

**⚙️ CI/CD** · *Onde: Passo 11*  
Testar (CI) e publicar (CD) automaticamente a cada envio. **É como:** Um colega que confere tudo antes de abrir a loja. **Na boutique:** GitHub Actions + publicação na Cloudflare.  
⚠️ **Erro comum:** Ignorar o vermelho e publicar à mesma.  
💡 **Dica:** Vermelho no Actions = não publiques.
