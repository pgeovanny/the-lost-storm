# ELDRA Voxel — preview
Fork independente do The Lost Storm. Preservar LICENSE, ASSETS.md e licenses/. Não utilizar áudio remoto nem servidor original. Não configurar VITE_SERVER_URL.
Cloudflare Workers: nome eldra-voxel, branch main, Node 22.18+, build: npm run build ; deploy: npx wrangler deploy. O diretório dist contém o jogo /play/, créditos e version.txt. O endereço raiz redireciona para /play/. O jogo ainda tem os modelos e a interface originais.
Teste local: npm ci && npm run dev -- --host 0.0.0.0 ; abrir /play/. Vite HMR para alterações sem deploy.
Não foi realizada publicação nem teste de compilação nesta etapa. 

## ELDRA 0.1.0
Migração inicial: curva ELDRA ativa com teto nativo 60, 100 espaços, caça local e poções, entrada sem lobby, traduções parciais. O armazenamento usa prefixo separado; não apaga o save anterior. Classes, raridades completas, forja, familiares, mapas próprios e modelos voxel ainda não integrados. O modo automático opera sobre as técnicas originais e não substitui a simulação autoritativa futura.

Correção: Impacto Titânico permanece desbloqueável pela árvore original, sem concessão duplicada no nível 1. O comando npm run build inclui a etapa de publicação estática.
