# Team Rediss Site

Site institucional de André Rediss, personal trainer e professor de Muay Thai. A aplicação apresenta os serviços, os planos de treino, o agendamento de aula experimental e as listas de espera das turmas de Muay Thai.

## Stack

- React 19, TanStack Start e TanStack Router
- Vite e TypeScript
- Tailwind CSS v4 e componentes shadcn/ui
- Renderização SSR com servidor Node em `server.mjs`
- n8n para agendamentos e para as listas de espera das turmas

## Requisitos

- Node.js 22, definido em `.nvmrc`
- npm

## Desenvolvimento

```bash
npm ci --ignore-scripts
npm run dev
```

Comandos disponíveis:

```bash
npm run build
npm run start
npm run lint
npm run format
```

`npm run start` serve o build SSR na porta definida por `PORT` ou na porta `3000`.

## Estrutura

- `src/routes/`: rotas file-based do TanStack Router.
- `src/routes/treinar/`: seletor de modalidade (Personal, Muay Thai particular e turma).
- `src/routes/treinar/personal/` e `src/routes/treinar/muaythai/`: planos, local e agendamento de aula experimental.
- `src/routes/treinar/turma/`: lista de espera da turma de Muay Thai (`index.tsx`), sem academia definida.
- `src/routes/sobre.tsx`: página "Sobre" (`/sobre`) com a trajetória do André, feita a partir do currículo em `docs/sobre-andre-rediss.md`. Não acrescente títulos ou números que não estejam no currículo.
- `src/lib/years.ts`: `calcYears()` e `martialArtsYears()`. Os anos de artes marciais (desde os 10) e de treinador (desde os 18) são calculados e mudam sozinhos a cada 6 de abril; não escreva o número fixo em textos nem em descrições.
- `src/lib/seo.ts`: `pageSeo()`, que monta título, descrição, canonical e as tags de prévia (Open Graph/Twitter) de cada rota.
- `public/`: `sitemap.xml`, `robots.txt`, favicons (`favicon.ico`, `icon-192.png`, `apple-touch-icon.png`) e a imagem de compartilhamento `og-image.jpg`.
- `src/components/`: componentes reutilizáveis e primitives shadcn/ui.
- `src/styles.css`: tokens visuais, tipografia e estilos globais.
- `src/routeTree.gen.ts`: arquivo gerado automaticamente pelo roteador; não editar manualmente.

## Perguntas Frequentes

A home tem uma seção de perguntas frequentes (`Faq` em `src/routes/index.tsx`). As perguntas e respostas ficam em `getFaqItems()`, que alimenta tanto a lista visível quanto os dados estruturados `FAQPage`. Cada item usa `<details>` para que as respostas fiquem no HTML mesmo fechadas, legíveis pelo Google e pelas IAs.

As respostas repetem informações de outras páginas: valores dos planos, endereço da Academia Moinhos Fitness, CREF, situação da turma e aula experimental gratuita (Personal e Muay Thai particular). Ao mudar alguma delas, atualize também a FAQ.

## Turma De Muay Thai

Há uma única lista de espera, em `/treinar/turma`, sem academia definida. As antigas páginas por unidade (`/treinar/turma/studio-top-fitness` e `/treinar/turma/ct-ishigeki`, com seus `/interesse`) foram removidas e redirecionam com 301 para `/treinar/turma` no `server.mjs`.

O formulário coleta nome, WhatsApp, idade e turno de interesse e envia para `/webhook/interesse/turma` (workflow "Receber interesse da turma de Muay Thai"), que valida os dados, grava na Data Table `interessados_turma_muay_thai` com status `novo` e devolve uma confirmação ao site. O webhook `/webhook/interesse/turma-ishigeki` e a Data Table `interessados_turma_ct_ishigeki` não são mais usados pelo site; as inscrições antigas continuam lá.

**A turma ainda não começou.** A página exibe "Em breve" e não anuncia data de início nem local enquanto a turma não for confirmada. O formulário funciona apenas como lista de espera: não promete vaga nem matrícula e não redireciona para o WhatsApp.

Ao abrir a turma, atualize a página `/treinar/turma`, o card em `/treinar` e as meta descriptions das duas rotas.

## Agendamento De Aula Experimental

As rotas `/treinar/personal/agendar` e `/treinar/muaythai/agendar` usam o `BookingCalendar`, que busca os horários livres em `/webhook/slots/...` e envia o agendamento para `/webhook/agendar/...` no n8n.

A busca de horários fica em `src/lib/slots.ts`. As páginas de planos (`/treinar/personal` e `/treinar/muaythai`) já buscam os horários ao abrir, então o calendário aparece praticamente na hora ao clicar em "Quero agendar". A resposta é reaproveitada por até 60 segundos e descartada depois de um agendamento confirmado. Enquanto os horários não chegam, o calendário mostra "Carregando horários disponíveis…". Os endpoints de horários só aceitam a origem `andrerediss.com` (CORS); a partir do `localhost` a busca falha.

Os horários de atendimento são configurados no n8n, não neste repositório. O site só oferece horários livres: o que já está na agenda "Trabalho" do Google fica bloqueado.

| Modalidade | Onde configurar | Atual |
| --- | --- | --- |
| Personal | Workflow `[Personal] Slots Disponíveis`, nó "Calcula Slots Livres" (`START_HOUR`, `END_HOUR`, `WORKING_DAYS`) | 14:00 às 22:00 (última aula às 21:00), segunda a sexta |
| Muay Thai | Planilha `Muay_Thai_Particular_Disponibilidade`, aba `Disponibilidade`: uma linha por dia e horário (`dia_semana` sem acento, `horario`, `disponivel` TRUE/FALSE) | 14:00 às 21:00, segunda a sexta |

Na planilha do Muay Thai, mantenha as linhas ordenadas por dia e horário, acima da legenda. Os workflows `Confirmar Agendamento` não validam o horário: só criam o evento no Google Calendar e enviam as mensagens de WhatsApp.

O assistente pessoal do Telegram (`[Assistente] Aviso de Novo Agendamento`, documentado em `../assistente/README.md`) lê esses eventos e depende do formato deles: título `Aula Experimental — <Modalidade> — <Nome>` e descrição com `WhatsApp: <número>` e `Agendado pelo site`. Se mudar esse formato em algum dos `Confirmar Agendamento`, ajuste também o nó "Monta Aviso", senão o aviso de agendamento para sem dar erro. O resumo diário e o `/agenda` do assistente usam a mesma janela de 14h às 22h do `[Personal] Slots Disponíveis`: mude os dois juntos.

## Deploy

O deploy de produção é feito no EasyPanel (serviço `team-rediss-site`) com Nixpacks 1.41.0, a partir do branch `main` e com caminho de build `/`. Os comandos de instalação, build e início (`npm install`, `npm run build` e `npm run start`) estão definidos no `nixpacks.toml` e também nas configurações de construção do EasyPanel — mantenha os dois iguais.

O runtime de produção é o Node 22, definido em dois lugares que precisam sempre coincidir: o `.nvmrc` (`22`) e o campo "Pacotes Nix" do EasyPanel (`nodejs_22`). Não remova o `.nvmrc`: sem ele o Nixpacks usa o padrão `nodejs_18`, que foi removido do Nix por ter chegado ao fim do suporte, e o build falha com `Node.js 18.x has reached End-Of-Life and has been removed`. Para mudar a versão, altere os dois juntos.

Não adicione um segundo pacote de Node (como `nodejs_20`) nem `NIXPACKS_NODE_VERSION` no EasyPanel, e não volte a colocar `nixPkgs` no `nixpacks.toml`: duas versões do Node na mesma imagem causam conflito no Nix.

O domínio canônico é `https://andrerediss.com`; o `server.mjs` redireciona `www` para o domínio sem prefixo.

Antes de publicar, execute:

```bash
npm run build
```
