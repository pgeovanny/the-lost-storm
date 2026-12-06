# ELDRA Voxel — preview
Fork independente do The Lost Storm. Preservar LICENSE, ASSETS.md e licenses/. Não utilizar áudio remoto nem servidor original. Não configurar VITE_SERVER_URL.
Cloudflare Workers: nome eldra-voxel, branch main, Node 22.18+, build: npm run build && node tools/eldra-publish.mjs ; deploy: npx wrangler deploy. O diretório dist contém o jogo /play/, créditos e version.txt. O endereço raiz redireciona para /play/. O jogo ainda tem os modelos e a interface originais.
Teste local: npm ci && npm run dev -- --host 0.0.0.0 ; abrir /play/. Vite HMR para alterações sem deploy.
Não foi realizada publicação nem teste de compilação nesta etapa. 
