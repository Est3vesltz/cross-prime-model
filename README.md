# cross-prime-model

Modelo demonstrativo de site para CT de Cross Training e Funcional (Nexus Health).
Base: odonto-prime-model (TanStack Start, site 100% estático, pré-renderizado).

## Onde mexer
- `src/lib/profile.tsx`: nome do CT, modalidade, CREF, cidade, WhatsApp.
- `src/lib/content.tsx`: todos os textos (modalidades, horários, aula experimental, equipe, planos, FAQ).
- `src/lib/brand.tsx` e `src/styles.css`: cores e fontes padrão (tema escuro).
- `src/assets/opt/`: fotos (hero, coach, gallery-1..4), em webp, nos tamanhos indicados pelos nomes.

## Prévia por cliente (sem publicar nada)
`/?nome=CT%20Titan&especialidade=Cross%20e%20Funcional&cidade=Santa%20Maria&whats=61999990000&cor1=E11D48&cor2=FACC15`

## Regras
CREF do estabelecimento e dos coaches visíveis; sem antes e depois, depoimentos ou promessa de resultado;
não usar a marca "CrossFit" (registrada), só "Cross Training".

## Build
`bun install && bun run build` → publicar a pasta `dist/client`.
