# 💬 App Mensagens Chat

Aplicação de chat em tempo real desenvolvida com ASP.NET Core e SignalR.

![Demo](wwwroot/img/demo.png)
## 🚀 Tecnologias

- **ASP.NET Core MVC** (.NET 9)
- **SignalR** - Comunicação em tempo real
- **Bootstrap 5** - Interface responsiva
- **jQuery** - Manipulação DOM
- **Emoji Picker Element** - Seletor de emojis

## ✨ Funcionalidades

- ✅ Múltiplas salas de chat (Geral, Esportes, Tecnologia, Música, Notícia, Jogos)
- ✅ Mensagens em tempo real
- ✅ Lista de usuários online por sala
- ✅ Notificações de entrada/saída de usuários
- ✅ Seletor de emojis
- ✅ Interface responsiva
- ✅ Envio de mensagens com Enter

## 📋 Pré-requisitos

- .NET 9 SDK
- Visual Studio 2022 ou VS Code

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd App-Mensagens-Chat
```

2. Restaure as dependências:
```bash
dotnet restore
```

3. Execute o projeto:
```bash
dotnet run
```

4. Acesse no navegador:
```
https://localhost:5001
```

## 📖 Como Usar

1. Na tela inicial, digite seu nome de usuário
2. Selecione uma sala de chat
3. Clique em "Entrar na sala"
4. Digite suas mensagens e clique em "Enviar" ou pressione Enter
5. Use o botão 😊 para adicionar emojis
6. Clique em "Sair da Sala" para voltar à tela inicial

## 📁 Estrutura do Projeto

```
App-Mensagens-Chat/
├── Hubs/
│   └── ChatHub.cs          # Hub SignalR
├── Views/
│   └── Home/
│       ├── Index.cshtml    # Tela do chat
│       └── Login.cshtml    # Tela de login
├── wwwroot/
│   ├── css/
│   │   └── brite.css       # Estilos customizados
│   └── js/
│       ├── Chat/
│       │   └── chat.js     # Lógica do chat
│       └── Login/
│           └── login.js    # Lógica do login
└── Program.cs              # Configuração da aplicação
```

## 🛠️ Tecnologias Detalhadas

### Backend
- **SignalR Hub**: Gerenciamento de conexões e salas
- **ASP.NET Core MVC**: Estrutura da aplicação

### Frontend
- **Bootstrap 5**: Layout e componentes
- **SignalR Client**: Conexão WebSocket
- **Emoji Picker Element**: Biblioteca de emojis
- **SessionStorage**: Armazenamento de dados do usuário

## 📝 Licença

Este projeto é de código aberto para fins educacionais.

## 👨💻 Autor

Desenvolvido durante estudos de ASP.NET Core e SignalR.
