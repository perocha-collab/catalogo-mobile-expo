
# Catálogo Interativo Mobile (Expo + React Native)

App de portfólio para listar produtos por categoria (masculino/feminino) consumindo a API pública **dummyjson**. 
Atende aos requisitos de **Login**, **Listagem com abas**, **Detalhes com navegação por ID** e **Logout**. 
Tecnologias: Expo, React Native, Axios e Redux Toolkit.

## Rodando o projeto
1) Pré-requisitos:
- Node LTS + npm ou yarn
- Expo CLI (`npm i -g expo` opcional)
- Android Studio (para emulador) ou dispositivo físico Android

2) Instale as dependências:
```bash
npm install
# ou
yarn
```

3) Execute:
```bash
npx expo start
```
- Pressione **a** para abrir no emulador Android (Android Studio).
- Ou escaneie o QR com o **Expo Go** no celular.

> Se quiser buildar nativo pelo Android Studio (opcional), use:
> ```bash
> npx expo run:android
> ```

## Fluxo do App
- **Login**: campos com validação simples (e-mail e senha obrigatórios). Estado salvo no Redux.
- **Abas**: Masculino / Feminino (Material Top Tabs). Dentro de cada aba, selecione uma categoria e os produtos são carregados via Axios.
- **Detalhes**: ao tocar em um item da lista, navega com o **ID** do produto e busca os detalhes em `/products/{id}`.
- **Logout**: botão no cabeçalho da tela do catálogo.

## Estrutura
```
src/
  components/
    ProductCard.js
  screens/
    LoginScreen.js
    HomeTabs.js
    CategoryScreen.js
    ProductDetailsScreen.js
  services/
    api.js
  slices/
    authSlice.js
  store/
    index.js
App.js
```

## Observações
- A API utilizada: https://dummyjson.com/docs
- Categorias masculinas: `mens-shirts`, `mens-shoes`, `mens-watches`
- Categorias femininas: `womens-bags`, `womens-dresses`, `womens-jewellery`, `womens-shoes`, `womens-watches`

## Próximos passos sugeridos
- Estilizar conforme o Figma (cores, espaçamentos, tipografia).
- Adicionar testes manuais e screenshots para o PDF de entrega.
- Tratar estados vazios/erro de forma mais elaborada (placeholders).


