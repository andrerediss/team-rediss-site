# Currículo de André Rediss (material do dono)

Fonte: currículo resumido que o André enviou a uma academia em 2026, colado por ele na sessão de 22/12/2026. É material para a futura página "Sobre André Rediss" (item 8 do plano em `CLAUDE.md`), para os textos de `/treinar/muaythai` (item 6) e para o `Person` no JSON-LD.

Use estes fatos como estão. Não acrescente títulos, números ou nomes que não estejam aqui sem confirmar com o dono.

## Texto original

- Praticante de artes marciais há 27 anos.
- Treinador de Muay Thai há 18 anos.
- Bacharel em Educação Física — CREF 040046-G/RS.
- Atuou como atleta de Muay Thai até 2011, participando de eventos regionais, campeonatos estaduais e Campeonato Brasileiro.
- Capacitado como treinador pela CBMTT, de acordo com o currículo técnico internacional da IFMA e WMC, em 2009.
- Curso de Treinador com Arjarn Gae Sor.Kaewsuek, referência mundial no Muay Thai e treinador-chefe da Elite Boxing, em 2016.
- Participação em diversos cursos, seminários e workshops ao longo da carreira, com grandes nomes do Muay Thai, como Kru Nuch e Pairojnoi Sor. Siamchai.
- Formação e aperfeiçoamento em arbitragem por diferentes escolas brasileiras, incluindo Kamankan (2012 e 2016) e AMTI (2015).
- Sócio-fundador do Conselho de Muaythai do RS, em 2015, entidade responsável pela introdução e consolidação das regras do Muaythai Profissional no Rio Grande do Sul.
- Árbitro profissional pelo Conselho de Muaythai do RS.

## Notas para usar no site

- **Anos de prática:** o site já calcula com `calcYears(1989, 10)` em `src/routes/index.tsx` (27 anos em dez/2026), o que bate com o currículo. Reaproveite essa função em vez de escrever o número fixo.
- **Anos como treinador:** "há 18 anos" envelhece. Confirmar com o dono o ano em que começou a dar aula (provavelmente 2008) e calcular a partir dele.
- **Formação:** o currículo diz "Bacharel em Educação Física"; a home diz "pós-graduado em Bodybuilding e Estética Corporal". As duas coisas podem aparecer juntas.
- **A confirmar com o dono antes de publicar:** grafia dos nomes (Arjarn Gae Sor.Kaewsuek, Kru Nuch, Pairojnoi Sor. Siamchai, Kamankan, AMTI), se ainda atua como árbitro, e se quer citar resultados ou quantos professores formou (a home diz "formei professores", sem número).
- **JSON-LD (`Person` em `__root.tsx`):** dá para acrescentar `hasCredential` (bacharelado, CREF, capacitação CBMTT 2009) e `memberOf` (Conselho de Muaythai do RS) quando a página "Sobre" for criada.
