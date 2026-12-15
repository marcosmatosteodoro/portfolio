<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Prévias de clientes (`public/previa/<slug>.html`)

Toda prévia, nova ou existente, termina o texto do rodapé com o link para o portfólio:

```html
· <a href="https://marcosmatosteodoro.dev">Veja outros trabalhos</a>
```

Ele entra dentro do último texto do `<footer>` (o `<span>` do crédito, ou o próprio texto quando não há `<span>`), sem elemento novo nem CSS novo: as prévias já têm `a{color:inherit}`.
