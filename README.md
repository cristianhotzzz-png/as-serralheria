# AS Serralheria — Oficina de orçamentos
Versão 1.1 | Agnaldo Santos da Silva · Carambeí, Paraná.

Aplicação responsiva, com identidade visual própria. Nenhum serviço foi publicado, nenhuma conta foi criada e não há dependências npm obrigatórias. A tabela de preços começa vazia para evitar valores fictícios em orçamentos reais.

## 1. Como abrir (recomendado)
1. Extraia o ZIP inteiro para uma pasta.
2. Instale o Node.js 22 ou superior: https://nodejs.org/.
3. No Windows, execute `ABRIR-WINDOWS.bat`. Ou abra o terminal na pasta e execute `npm start`.
4. Abra **http://127.0.0.1:3000** no navegador. Mantenha o terminal aberto enquanto usar.
5. Em Configurações, preencha WhatsApp, endereço e documento (se houver). Cadastre os preços reais em Materiais e preços.

Não precisa de GitHub, banco de dados remoto, npm install nem API paga para fazer orçamentos manualmente. A pasta `public/` também pode ser hospedada como site estático, mas não oferece a interpretação de IA nesse modo. Evite abrir index.html diretamente pelo explorador: o armazenamento e OCR podem falhar com file://.

## 2. Do papel ao orçamento
- Crie um orçamento e informe nome do cliente, telefone, projeto e local.
- Anexe até seis fotos em JPG/PNG/WebP (no celular, o seletor pode oferecer câmera). A foto é redimensionada para limitar armazenamento. HEIC pode não abrir em todos os navegadores; use JPG/PNG.
- Use **Ler texto das fotos (grátis)**. A biblioteca Tesseract.js é carregada pela internet e processa a imagem no navegador; o texto poderá ficar imperfeito, especialmente manuscrito. Digite ou corrija as medidas manualmente. Escreva unidades junto de cada dimensão: `Portão 250 cm x 180 cm`.
- **Sugerir medidas do texto** procura cotas com m, cm ou mm. Cada linha gera uma sugestão com até duas cotas explícitas; não é um interpretador geométrico. `2 x 3 m` sem unidade na primeira cota não é interpretado como duas medidas.
- **Interpretar desenho com IA** é um modo opcional, explicado abaixo. Nenhuma leitura mede distância real a partir dos pixels. Nunca aprove medidas ilegíveis ou incertas; confirme pessoalmente antes da fabricação.
- Adicione sugestões ao orçamento, revise dimensões, unidade, quantidade e preço. Escolha o tipo de cobrança correto; a sugestão de duas dimensões usa área como ponto de partida, não como conclusão.
- Inclua mão de obra, transporte, acréscimo sobre custo e desconto. Salve. Para imprimir ou compartilhar, todas as sugestões adicionadas precisam estar revisadas.
- **Imprimir / salvar PDF** abre a impressão do navegador; escolha Salvar como PDF. O WhatsApp abre com uma mensagem pronta para revisão e envio manual; não envia anexos ou mensagens automaticamente. As propostas não exibem preço unitário interno, margem ou anotações internas.

## 3. Configuração opcional da IA de visão
O modo OCR gratuito é separado da API de IA. Para interpretar desenhos com um modelo de visão:
1. Crie/obtenha uma chave de API com faturamento ativo em https://platform.openai.com/api-keys. A assinatura do ChatGPT não inclui necessariamente créditos de API.
2. Copie `.env.example` para `.env` na pasta raiz (no Windows, verifique se o arquivo não virou `.env.txt`). Preencha `OPENAI_API_KEY` e mantenha a chave privada. O modelo padrão é `gpt-4.1-mini`; altere `OPENAI_MODEL` para outro modelo de visão com Structured Outputs disponível na sua conta, se necessário.
3. Feche o servidor anterior e execute `npm run start:env` (ou `ABRIR-WINDOWS.bat`, que detecta .env).
4. Em Configurações, use Verificar conexão IA. Essa verificação indica presença da chave, não autentica os créditos. Teste uma foto real e confirme as sugestões.

A integração usa a Responses API e envia apenas as fotos do orçamento após confirmação. Há cobrança conforme a API, sem previsão fixa de custo. O código não grava a chave no navegador e envia `store:false`; isso não garante ausência de retenção pelo fornecedor. Não envie dados pessoais desnecessários, especialmente documentos, rostos, endereços ou nomes nas imagens. Consulte a política aplicável. A integração foi preparada, mas não testada com chave real neste pacote.
Documentação: https://developers.openai.com/api/docs/guides/images-vision e https://developers.openai.com/api/docs/guides/structured-outputs.
OCR: https://github.com/naptha/tesseract.js.

## 4. Como os cálculos funcionam
- Metro linear: quantidade × comprimento × (1 + perda/100).
- Área: quantidade × comprimento × largura × (1 + perda/100).
- Perímetro retangular: quantidade × 2 × (comprimento + largura) × (1 + perda/100).
- Barra inteira: arredonda para cima a metragem total dividida pelo comprimento da barra; NÃO otimiza plano de corte. Exemplo: quatro peças de 2,5 m requerem no mínimo duas barras de 6 m; outros comprimentos podem exigir mais barras do que a fórmula estima. Faça a conferência real dos cortes.
- Quilograma/unidade: quantidade ou peso informado × (1 + perda/100). Para itens indivisíveis, ajuste manualmente a quantidade de compra.
- Cada item é multiplicado pelo preço cadastrado. Custo = materiais + mão de obra + outros custos. Acréscimo = custo × percentual/100. Total = custo + acréscimo − desconto (não fica negativo). Acréscimo sobre custo não é margem percentual sobre a venda.
- O sistema não calcula peso de perfil automaticamente nem dimensiona soldas, resistência, fixações, estruturas ou capacidade de carga. Medidas inseridas e preço final são de responsabilidade do profissional.

## 5. Armazenamento, backup e acesso em outros dispositivos
Os registros ficam no IndexedDB do navegador, vinculados ao endereço usado e ao perfil do navegador. Após salvar, permanecem ao recarregar. Rascunhos ainda não salvos podem ser perdidos. Cada dispositivo tem seus dados locais; não há sincronização em nuvem. Não limpe dados do site sem backup. Modo privado pode perder dados ao fechar.
Em Configurações, baixe o JSON de backup (contém clientes, preços, propostas, fotos). Guarde de forma segura. Restaurar substitui os dados atuais. Exporte antes de mudar o endereço do site. Use somente backups confiáveis.

Se for hospedar o servidor Node, use HTTPS, `HOST=0.0.0.0`, `PORT` definido pelo serviço e `ADMIN_PASSWORD` forte de pelo menos 12 caracteres; o servidor exige senha para interfaces externas. Autenticação HTTP Basic protege o servidor, não criptografa o armazenamento do aparelho. Não exponha o servidor por HTTP público. Para uso multiusuário com sincronização, seria necessário adicionar autenticação individual e banco de dados. Não foi publicado nada.

## 6. Arquivos
- `public/`: interface, cálculos, estilos, logo oficial PNG com Maverick marrom, ícones PNG e versões SVG anteriores, manifesto e cache offline básico em contexto seguro.
- `server.mjs`: servidor Node e endpoint opcional de IA, sem dependências externas npm.
- `tests/calculos.cjs`: testes automatizados (execute `npm test`).
- `.env.example`: modelo de configuração sem segredos.

Nome comercial AS Serralheria, paleta verde-escuro/cobre, engrenagem e carro antigo são escolhas de design propostas; não são razão social registrada. A marca pode ser alterada nos arquivos PNG e SVG e o nome de proposta nas configurações. Telefone, CNPJ e preços foram deixados em branco porque não foram fornecidos.
