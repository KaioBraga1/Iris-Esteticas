# Como publicar o site na Hostinger

## 1. Preencher os dados
1. Abra a pasta do site no VS Code.
2. Use `Cmd+Shift+H` (localizar e substituir em todos os arquivos) para trocar:
   `[DOMINIO]`, `[ENDEREÇO]`, `[RQE]` e `[INSTITUTO]`.
3. Escreva o domínio sem `https://` e sem barra no fim. Exemplo: `irisandraleyva.com.br`.
4. Procure por `[` seguido de letra maiúscula nos arquivos `.html`, `.xml` e `.txt`. Não pode sobrar nenhum.
5. Abra o `index.html` com dois cliques e confira os textos e o mapa.

## 2. Apontar o domínio
- **Comprado na Hostinger:** no hPanel, em Sites, adicione o site e escolha o domínio.
- **Comprado em outro lugar (ex.: Registro.br):** adicione o domínio no hPanel, copie os dois
  nameservers que a Hostinger mostrar e cole no painel onde o domínio foi comprado, na parte de DNS.
  A mudança pode levar até 24 horas ou mais.

## 3. Ativar o SSL (antes de subir os arquivos)
1. No hPanel, abra o site e vá em Segurança > SSL.
2. Instale o certificado gratuito e espere aparecer como ativo.

O `.htaccess` força HTTPS. Sem SSL ativo, o navegador mostra erro de segurança.

## 4. Subir os arquivos
1. No hPanel, abra o Gerenciador de Arquivos e entre em `public_html`.
2. Se houver um arquivo de exemplo (`default.php` ou `index.html`), confira que é só o exemplo e remova.
3. Envie o **conteúdo** da pasta, não a pasta inteira. O `index.html` fica direto em `public_html`.
4. O `.htaccess` começa com ponto e fica escondido no Mac. Mostre com `Cmd+Shift+.` no Finder.
5. O `DEPLOY.md` e o `img/README.md` não precisam subir.

Deve ficar assim:

    public_html/
      index.html
      politica-de-privacidade.html
      favicon.svg  robots.txt  sitemap.xml  .htaccess
      css/  js/  img/

## 5. Testar
- [ ] No celular, pela internet móvel: o site abre com cadeado.
- [ ] Digitar `http://` no começo leva para `https://`.
- [ ] O botão flutuante abre a conversa certa no WhatsApp, com a mensagem pronta.
- [ ] Os botões dos seis procedimentos abrem o WhatsApp.
- [ ] O menu abre, fecha e leva às seções.
- [ ] O mapa mostra o endereço certo.
- [ ] Colar o link no WhatsApp mostra a imagem com foto e nome.

Mudou algo e não apareceu? Limpe o cache no hPanel e abra em aba anônima.

## 6. Aparecer no Google
1. Cadastre o site no Google Search Console e envie `https://SEU-DOMINIO/sitemap.xml`.
2. Teste os dados estruturados em https://search.google.com/test/rich-results e https://validator.schema.org.
3. Crie o Perfil da Empresa no Google com o mesmo nome, endereço, telefone e horário do site.
   Para busca local, isso pesa tanto quanto o próprio site.
4. Coloque o link do site na bio do Instagram.
