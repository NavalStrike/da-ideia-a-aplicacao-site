# Fichas técnicas: ferramentas e preços

Ferramentas, planos e preços de cada missão. Os preços mudam: confirma sempre no site oficial antes de pagar.

[← Voltar ao início](../)

## Ficha técnica da Missão 2: ferramentas e preços

| Ferramenta                                     | Preço                                                | Para quê                                             |
|------------------------------------------------|------------------------------------------------------|------------------------------------------------------|
| [Figma](https://www.figma.com/pricing) Starter | Grátis (3 ficheiros de equipa, rascunhos ilimitados) | Wireframes, mockups, protótipos. Padrão da indústria |
| Figma Professional                             | pago, por lugar                             | Só quando tiver equipa                               |
| Penpot                                         | Grátis, open source                                  | Alternativa ao Figma sem limites                     |
| Canva                                          | Grátis / Pro                                         | Logotipo, ícone e imagens de marketing               |
| Material Design 3 e Apple HIG                  | Grátis                                               | Regras oficiais de design para Android e iOS         |

## Ficha técnica da Missão 4: ferramentas e preços

| Framework                                       | Gera                  | Custo                                                                              | Nota                                     |
|-------------------------------------------------|-----------------------|------------------------------------------------------------------------------------|------------------------------------------|
| React (Vite / Next.js)                          | Web e PWA             | Grátis                                                                             | Maior comunidade; é o que o Lovable gera |
| React Native + [Expo](https://expo.dev/pricing) | Android + iOS (+ web) | Grátis; builds na nuvem grátis com limite mensal; Starter pago | Compila para iPhone sem precisar de Mac  |
| Flutter                                         | Android + iOS + web   | Grátis                                                                             | Base do FlutterFlow                      |
| Kotlin / Swift                                  | Só Android / só iOS   | Grátis (iOS exige Mac)                                                             | O "palácio": duas apps para manter       |

O React é uma **biblioteca** de interface: constrói os ecrãs. O Next.js, o React Native com Expo e o Flutter funcionam como **frameworks**: trazem também a organização das páginas, a navegação e a construção da app.

Componentes grátis: shadcn/ui e Tailwind CSS (web), React Native Paper (Expo). Ferramentas grátis: VS Code, Git + GitHub, Expo Go (testar no telemóvel em segundos).

## Ficha técnica da Missão 5: ferramentas e preços

| Plataforma                                             | Base de dados     | Grátis inclui                                                               | Primeiro plano pago                                                                        |
|--------------------------------------------------------|-------------------|-----------------------------------------------------------------------------|--------------------------------------------------------------------------------------------|
| [Supabase](https://supabase.com/pricing) (recomendado) | PostgreSQL (SQL)  | 500 MB de BD, 50 000 utilizadores ativos/mês, 1 GB de ficheiros, 2 projetos | Pro (pago): 8 GB, 100 000 utilizadores ativos/mês, limite de gastos ligado por defeito |
| [Firebase](https://firebase.google.com/pricing)        | Firestore (NoSQL) | 1 GiB, 50 000 leituras/dia, 20 000 escritas/dia                             | Blaze: paga o que passar do grátis; o Cloud Storage exige Blaze desde fevereiro de 2026    |
| Appwrite / PocketBase                                  | Várias            | Open source, alojamento próprio                                             | VPS pago                                                                 |

Cuidados: os projetos grátis do Supabase são pausados quando têm pouca atividade durante 7 dias (os pagos não) e podem ser restaurados até 1 ano depois; domínio próprio na API é um extra pago. No Firebase cada leitura conta: um ecrã mal feito multiplica a fatura. Ativa sempre o **RLS** (ver Missão 6) e nunca ponhas uma chave secreta (`sb_secret_...` ou a antiga `service_role`) dentro da app.

## Ficha técnica da Missão 7: ferramentas e preços

| Serviço             | Recomendação                                                                                                   | Preço                                                     | Atenção                                                                                                    |
|---------------------|----------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| Alojamento web      | [Cloudflare Workers](https://workers.cloudflare.com) (static assets; sucessor recomendado do Cloudflare Pages) | Grátis; os pedidos a ficheiros estáticos não são cobrados | O Vercel Hobby é só para uso não comercial; uma app com receitas precisa do Pro (20 USD/utilizador/mês)    |
| Domínio             | .com (Cloudflare Registrar, Namecheap)                                                                         | ~10–15 USD/ano (aproximado)                               | Necessário para e-mail profissional e para as lojas                                                        |
| E-mails automáticos | Resend, Brevo                                                                                                  | Planos grátis com limite                                  | Configurar SPF/DKIM para não cair no spam                                                                  |
| Notificações push   | Firebase Cloud Messaging, OneSignal, Expo Notifications                                                        | Grátis                                                    | Funciona com Supabase                                                                                      |
| Pagamentos          | Stripe, PayPal ou o gateway local mais usado no teu país                                                       | Comissão por pagamento                                    | Exige verificação de identidade e, muitas vezes, empresa registada; confirma a disponibilidade no teu país |
| Analítica           | Google/Firebase Analytics, PostHog                                                                             | Grátis                                                    | Escolhe uma                                                                                                |
