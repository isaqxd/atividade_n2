**App de Conferência de Compras por Imagem (Lista Inteligente)**

**Valor total: 2,5 pontos**

**Objetivo do Projeto**

Desenvolver um **aplicativo mobile em React Native** que permita ao usuário:

- **Tirar foto de um produto na prateleira (gôndola)**;
- Criar, a partir dessa imagem, um **item em uma lista de compras**;
- Informar **valor unitário** e **quantidade** do produto;
- Calcular automaticamente o **valor total da compra**;
- **Adicionar e remover itens** da lista;
- Conferir, no caixa, se os **valores cobrados estão coerentes com os valores da prateleira**.

O app deve utilizar **Firebase (Google Cloud)** para autenticação e persistência dos dados.

**Tecnologias obrigatórias**

- **React Native**
- **Firebase Authentication**
- **Cloud Firestore**
- **Firebase Storage**
- **Câmera do dispositivo**
- Biblioteca de manipulação de imagens (expo-camera, expo-image-manipulator ou similar)

**Rotina 1 - Login e Autenticação (0,5 ponto)**

**Requisitos**

- Tela de login com **e-mail e senha**;
- Autenticação via **Firebase Authentication**;
- Apenas usuários logados podem acessar a lista de compras.

**Pontuação**

| **Critério**                              | **Pontos** |
| ----------------------------------------- | ---------- |
| Integração correta com Firebase Auth      | 0,3        |
| Validação de campos e tratamento de erros | 0,2        |
| **Subtotal**                              | **0,5**    |

**Rotina 2 - Captura e Tratamento da Imagem do Produto (0,5 ponto)**

**Requisitos**

- Uso da **câmera** para fotografar o produto na gôndola;
- Tratamento obrigatório da imagem antes do upload:
  - Redimensionamento;
  - Compressão para reduzir tamanho;
- Upload da imagem para o **Firebase Storage ou gravando em diretório local com o recurso a sua escolha.**;
- Armazenar a **URL da imagem** no Firestore vinculada ao item.

**Pontuação**

| **Critério**                             | **Pontos** |
| ---------------------------------------- | ---------- |
| Captura da imagem via câmera             | 0,2        |
| Tratamento da imagem (resize/compressão) | 0,2        |
| Upload e salvamento da URL               | 0,1        |
| **Subtotal**                             | **0,5**    |

**Rotina 3 - Cadastro de Itens na Lista de Compras (0,75 ponto)**

**Campos obrigatórios por item**

- Nome do produto;
- Imagem do produto;
- Valor unitário;
- Quantidade;
- Valor total do item (valor × quantidade).

**Requisitos**

- Inserção manual dos dados após a foto;
- Salvamento dos itens no **Firestore**;
- Cada usuário deve visualizar **apenas sua própria lista**.

**Pontuação**

| **Critério**                        | **Pontos** |
| ----------------------------------- | ---------- |
| Formulário funcional com validações | 0,35       |
| Salvamento correto no Firestore     | 0,25       |
| Associação dos itens ao usuário     | 0,15       |
| **Subtotal**                        | **0,75**   |

**Rotina 4 - Gerenciamento da Lista e Cálculo do Total (0,75 ponto)**

**Requisitos**

- Listagem de todos os itens adicionados;
- Possibilidade de:
  - Alterar quantidade;
  - Excluir itens;
- **Cálculo automático** de:
  - Total por item;
  - Total geral da compra;
- Atualização dinâmica dos valores na tela.

**Pontuação**

| **Critério**                     | **Pontos** |
| -------------------------------- | ---------- |
| Listagem dinâmica dos itens      | 0,25       |
| Inclusão/remoção/edição de itens | 0,25       |
| Cálculo correto do valor total   | 0,25       |
| **Subtotal**                     | **0,75**   |