# Espaço Acadêmico — UNOESC

Página web para organizar links e recursos acadêmicos em um só lugar.

## O que você encontra

- Menu com links de demonstração. Os itens usam `href="#"` até receberem os endereços dos serviços.
- Seções expansíveis para consultar os conteúdos da página.

## Executar localmente

Baixe ou clone o repositório e sirva a pasta raiz com um servidor estático. Com Python 3 instalado, execute `python -m http.server 8000` e acesse [localhost:8000](http://localhost:8000/).

## Arquivos principais

- [`index.html`](index.html)
- [`style.css`](style.css)
- [`script.js`](script.js)

## Testes do menu

Na raiz do projeto, com Node.js 20 ou superior, execute `node --test tests/menu.test.cjs`. O teste usa um DOM simulado e verifica a expansão das seções, o fechamento do menu e o retorno de foco ao usar Escape.
