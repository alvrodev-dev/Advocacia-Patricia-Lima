# Patrícia Lima Advocacia

Demonstração local de Álvaro José. Sem publicação ou vínculo contratual. As fotos de arquitetura são ilustrativas.

## Execução

Use Node e npm. Em uma instalação nova, rode `npm.cmd ci`. Inicie com `npm.cmd run dev` e abra http://127.0.0.1:5174/ ou http://127.0.0.1:5174/identidade.html. Ctrl+C encerra o Vite.

- Com o servidor ativo, execute `npm.cmd test` em outro terminal. Playwright usa Edge. As capturas são atualizadas em screenshots.
- Revise as imagens antes de executar `npm.cmd run slides`. O PptxGenJS grava os PowerPoints em apresentacao. A versão visual omite a página de investimento.
- Para gerar os PDFs, use a exportação do PowerPoint ou scripts/export.ps1 no Windows com PowerPoint instalado e execução de scripts permitida. O script também cria renderizações em documentacao.
- scripts/brand.mjs recompõe os SVG e fontes. scripts/images.mjs prepara os WebP a partir de scripts/originais. Preserve alterações manuais antes de regenerar.
- As folhas de revisão em documentacao foram geradas com scripts/proof.cjs, passando diretório e nome de saída sem extensão. Os slides têm texto editável em Georgia e Arial para compatibilidade. As telas e a marca são imagens.

## Conteúdo e privacidade

Edite dados, perfil, artigos, áreas, atendimento e dúvidas em config.js. O conteúdo é local e confiável. Rótulos fixos e metadados ficam no HTML. Para novos artigos, forneça a imagem leituraN.webp correspondente à posição a partir de zero. Os preços e condições são internos a scripts/slides.mjs.

Mantenha DEMO_MODE ativo. O formulário simula o envio, descarta o conteúdo e não possui destino. O WhatsApp abre um aviso local. O mapa externo só abre por clique. Não há coleta por analytics ou banco de dados. O noindex permanece ativo no HTML.

Antes de eventual publicação, confirmar o endereço e a localização no mapa, contatos, OAB, foto autorizada, formação, especializações, biografia, áreas e horários. Revisar os textos e política de privacidade com a responsável. A demonstração não equivale a parecer de conformidade.

## Verificações

Testado com Playwright no Edge em 1920×1080, 1366×768, 768×1024, 430×932, 390×844 e 360×800. Inclui imagens, fontes, largura, links internos, teclado nos acordeões, menu, simulação, validação do formulário, armazenamento, erros de console e movimento reduzido. Não houve teste em dispositivos físicos. PDFs validados em 16:9, com 9 e 10 páginas. As duas versões renderizadas foram revisadas.

## Referências consultadas em 20/12/2026

[Publicidade profissional da OAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021), [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) e [licença para uso comercial do Pexels](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project).

Fotos usadas [6636291](https://images.pexels.com/photos/6636291/pexels-photo-6636291.jpeg), [6585601](https://images.pexels.com/photos/6585601/pexels-photo-6585601.jpeg), [7534804](https://images.pexels.com/photos/7534804/pexels-photo-7534804.jpeg), [4050315](https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg), [4467735](https://images.pexels.com/photos/4467735/pexels-photo-4467735.jpeg). Licenças das fontes e do Lucide em documentacao.
