# FAVORITOS-WAILS

## O que é:
Um sistema GUI para desktop que gerencia favoritos e permite abrí-los no navegador padrão do sistema operacional (ou o que o usuário definiu). Aqui, favoritos são sites favoritos do usuário, que pode ser cadastrado, atualizado e removido a qualquer momento.<br>
Eu já tenho essa aplicação em Python, feito com Tkinter. Mas achei que com uma ferramenta webview a aplicação ficaria com uma usabilidade melhor.

## Ferramentas de desenvolvimento
Foi desenvolvido em cima do projeto <a href="https://wails.io/">Wails</a>, que premite desenvolvimentos de aplicações desktop com a linguagem de programação Go no backend e biblioteca do Javascript no frontend.

## Como usar em modo dev:
Se você quiser rodar esta aplicação em modo dev e personalizá-la, você pode digitar no terminal:
```

git clone https://github.com/tiagoenriquez/favoritos-wails
cd favoritos-wails
go mod tidy
cd frontend
npm install
cd ..
wails dev

```
Para rodar esses comando, você vai precisar do Wails-CLI. Para isntalá-lo, basta digitar:
```

go install github.com/wailsapp/wails/v2/cmd/wails@latest

```
