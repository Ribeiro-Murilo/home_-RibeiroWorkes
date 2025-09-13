# Substituição de Ícones - Ribeiro Workes

## Instruções para substituir os ícones pelos novos do logo "Ribeiro Workes"

Você precisa substituir os seguintes arquivos na pasta `public/` com versões baseadas no seu logo:

### 1. favicon.ico
- **Localização:** `public/favicon.ico`
- **Tamanho:** 16x16, 32x32, 48x48 pixels (multi-size ICO)
- **Formato:** .ico

### 2. logo192.png
- **Localização:** `public/logo192.png`
- **Tamanho:** 192x192 pixels
- **Formato:** PNG com fundo transparente

### 3. logo512.png
- **Localização:** `public/logo512.png`
- **Tamanho:** 512x512 pixels  
- **Formato:** PNG com fundo transparente

## Como gerar os ícones

### Opção 1: Usando ferramentas online
1. Acesse: https://realfavicongenerator.net/
2. Faça upload da sua imagem do logo "Ribeiro Workes"
3. Configure as opções:
   - iOS: Use a imagem com fundo
   - Android: Use fundo transparente
   - Windows: Use a imagem original
4. Baixe o pacote gerado
5. Substitua os arquivos na pasta `public/`

### Opção 2: Usando imagemagick (linha de comando)
```bash
# Para favicon.ico (a partir de uma PNG 512x512)
convert logo-512.png -resize 256x256 -resize 128x128 -resize 64x64 -resize 48x48 -resize 32x32 -resize 16x16 favicon.ico

# Para logo192.png
convert logo-original.png -resize 192x192 logo192.png

# Para logo512.png  
convert logo-original.png -resize 512x512 logo512.png
```

### Opção 3: Usando Figma/Photoshop/GIMP
1. Abra sua imagem original do logo
2. Redimensione para cada tamanho necessário
3. Exporte mantendo a qualidade
4. Para o favicon.ico, use ferramentas específicas ou converta PNG para ICO

## Cores recomendadas para o logo

Baseado no design atual da aplicação:
- **Azul principal:** #3182CE (para "Ribeiro")
- **Cinza claro:** #E2E8F0 (para "Workes" e ícones)
- **Fundo escuro:** #2D3748
- **Accent:** #2563eb

## Verificação

Após substituir os arquivos:
1. Teste o favicon no navegador
2. Verifique se o logo aparece corretamente no header
3. Teste em diferentes tamanhos de tela
4. Verifique se o manifest.json está funcionando (adicionar à tela inicial no mobile)

## Status das alterações já feitas

✅ Logo adicionado ao Header da aplicação  
✅ CSS do logo configurado com hover effect  
✅ manifest.json atualizado com informações corretas  
✅ Cores do tema atualizadas  
⏳ Aguardando substituição dos arquivos de ícone físicos  

## Arquivos que foram modificados

- `src/components/Header/Header.tsx` - Adicionado logo
- `src/components/Header/Header.css` - Estilos do logo
- `src/assets/logo.svg` - Logo em SVG criado
- `public/manifest.json` - Informações atualizadas
- `public/index.html` - Já configurado para usar os ícones