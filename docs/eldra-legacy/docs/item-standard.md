# ELDRA — Contrato de equipamentos 1.0 (2.31)
Status: rascunho acumulado, não publicado. O catálogo e os efeitos da Vanguarda estão ligados ao jogo; os modelos das demais classes são dados preparatórios, não conteúdo liberado.

## Invariantes
- Origem = família artística/elemental; qualidade = quantidade e potencial de atributos naturais; pureza = posição dos valores dentro dos intervalos sorteados; refinamento = progresso individual de +0 a +12; Insígnia = orientação de atributos adicionais; assinatura = propriedade fixa Transcendente.
- Cada exemplar tem ID independente, modelo, seed e qualidade. Os atributos naturais são regenerados deterministicamente pelo seed no padrão atual. Antes de uma migração de versão do gerador em produção, versionar ou materializar os rolls para não alterar itens conquistados.
- A Forja, o Despertar e os Ecos não modificam a Pureza. A assinatura Transcendente não é refinada. Uma peça pode ter atributos-base adicionais herdados do modelo; qualidade acrescenta 0/1/2/3/4/4 modificadores únicos elegíveis, limitada pelo pool, e Transcendente recebe assinatura.
- Um Eco por exemplar, por categoria de equipamento. O mesmo Eco não acumula em dois itens equipados. Ecos de Familiar são outro espaço. Remover custa 15 ouro. Favorito, equipado, bloqueado e Eco encaixado protegem contra descarte. A equipagem automática respeita bloqueio, propriedade, nível, classe e unicidade da instância.
- Inventário: 100 espaços, equipamentos individuais, materiais empilhados por tipo, uma reserva para poções. Arena isolada da aventura.
- A avaliação é uma heurística de dano/sobrevivência/mobilidade, considerando conjuntos, Eco e Despertar; a busca é aproximada (beam de 24), não garante ótimo global. Não vender/descartar itens automaticamente.
- Todos os valores são locais; multiplayer e comércio exigem persistência e autoridade no servidor.

## Classes
Vanguarda (guardian): espada, martelo, lança, escudo, placa; foco em físico, bloqueio, defesa, impacto.
Runomante (arcanist): cetro, cajado, varinha, tomo/foco; foco em magia, penetração mágica, recarga, fluxo. Modelo preliminar no jogo, equipamentos ainda reservados.
Rastreador (ranger, nome provisório): arco, besta, arco longo, aljava; crítico, velocidade, mobilidade e precisão.
Lâmina do Véu (shadow, nome provisório): adagas, lâmina dupla, garras, lâmina auxiliar; críticos, cadência e sustentação.
Cada classe tem 5 Origens x 10 modelos = 50 modelos, 200 no padrão. Só os 50 da Vanguarda são registrados no catálogo equipável. Arte e motor das três classes serão implementados separadamente. Não criar drops para modelos reservados.

## Atributos e limites
Fonte canônica: assets/item-standard.js. Atributos percentuais são frações (0.05 = 5%). Limites atuais: crítico 60%, multiplicador crítico total 2,8x, velocidade ataque 1,65x, movimento 310, recarga 35%, regeneração vital 6/s, absorção 20%, bloqueio 35%, roubo de vida 10%, bônus básico/técnicas 30% cada, bônus chefe 25%. Bloqueio exige escudo e reduz 35% do golpe após absorção; roubo de vida considera dano efetivo, sem dano de Familiar, até 4% HP máximo por impacto de combate (inclui todos os alvos). Não anunciar resistência elemental ou tenacidade antes da integração dos tipos de dano/controle. Resistência mágica é aplicada a ataques marcados como mágicos; monstros atuais são majoritariamente físicos.
 
## Conjuntos
2/4/6 peças, excluindo anéis. Bônus estáticos e habilidades de seis peças em item-standard.js. Barreira Cristalina: golpe abaixo de 35% vida, até 6% da vida máxima, 25s. Ciclo Vivo: +3% vida por abate real, 10s. Descarga de Lyrn: +15% primeiro ataque básico elegível, 8s. Sentença do Ocaso: +6% dano abaixo/igual 30% HP. Chama Perene: +4% recurso ao acertar técnica, 12s. Família atual ativa somente com seis peças efetivamente equipadas. Procs não são replicados pelo Familiar. Resets e transição da Arena isolam recargas.

## Ecos
18 existentes com fontes atuais, mais 6 exclusivos da Vanguarda para teste (Colosso, Muralha, Carrasco, Sanguessuga, Duelista e Orbe Solar). 9 cartas reservadas para próximas classes (3 por classe). 33 artes individuais em echo-art.js; a borda indica qualidade, a arte mantém identidade. Não alterar as tabelas de drops existentes neste estágio. Os 6 novos Ecos só recebem fonte definitiva na etapa de loot; os 9 reservados não podem ser obtidos nem encaixados ainda.

## Próxima etapa
Balancear com partidas reais, inspecionar interface e ícones no navegador, calibrar loot por monstro/região, intervalos de pureza e economia. Implementar as três classes e seus próprios modelos gráficos antes de liberar os 150 itens. Nenhuma nova publicação nesta etapa.
