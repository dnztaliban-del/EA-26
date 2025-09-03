# EA-26 - Ferramenta Editável

## Descrição
A EA-26 é uma ferramenta editável completa para inserção e gerenciamento de informações de projetos, com funcionalidades específicas para gestão de jogadores, gestores e sistemas de pontuação esportiva.

## Funcionalidades Principais

### 🏆 Gestão de Projetos Esportivos
- **Informações do Projeto**: Nome, descrição, categoria, prioridade
- **Cronograma**: Datas de início e término
- **Responsabilidades**: Gestores e responsáveis
- **Status**: Acompanhamento do progresso
- **Orçamento**: Controle financeiro

### ⚽ Sistema de Jogadores
- **Cadastro de Jogadores**: Nome, posição, idade, nacionalidade
- **Estatísticas**: Gols, assistências, cartões, minutos jogados
- **Avaliações**: Sistema de notas e desempenho
- **Histórico**: Transferências e clubes anteriores

### 👔 Gestão de Gestores
- **Perfil do Gestor**: Nome, experiência, especialização
- **Responsabilidades**: Áreas de atuação
- **Histórico**: Clubes e projetos anteriores
- **Contatos**: Informações de comunicação

### 📊 Sistema de Pontuação
- **Critérios Personalizáveis**: Definição de métricas
- **Cálculos Automáticos**: Pontuação baseada em performance
- **Rankings**: Classificações automáticas
- **Relatórios**: Análises detalhadas

### 🔧 Campos Personalizáveis
- **Campos Dinâmicos**: Adicione campos específicos conforme necessário
- **Tipos Variados**: Texto, números, datas, seleções, checkboxes
- **Validação**: Controle de dados inseridos
- **Flexibilidade**: Adaptação para diferentes necessidades

## Como Usar

### 1. Instalação
1. Extraia todos os arquivos do ZIP
2. Abra o arquivo `index.html` em seu navegador
3. A ferramenta estará pronta para uso

### 2. Inserção de Dados
- Preencha os campos principais na seção "Informações Principais"
- Use o botão "Adicionar Campo" para criar campos personalizados
- Os dados são salvos automaticamente a cada 30 segundos

### 3. Gerenciamento
- **Salvar**: Salva os dados no navegador
- **Carregar**: Importa dados de arquivo JSON
- **Exportar**: Gera arquivos em JSON, CSV ou TXT
- **Limpar**: Remove todos os dados

### 4. Campos Específicos para Futebol

#### Jogadores
- Nome completo
- Posição (Goleiro, Zagueiro, Meio-campo, Atacante)
- Idade e data de nascimento
- Nacionalidade
- Clube atual
- Valor de mercado
- Estatísticas da temporada
- Avaliação de desempenho (1-10)

#### Gestores
- Nome e cargo
- Experiência (anos)
- Especialização técnica
- Clubes gerenciados
- Títulos conquistados
- Estilo de gestão
- Contatos profissionais

#### Sistema de Pontuação
- Critérios de avaliação
- Pesos por categoria
- Pontuação mínima/máxima
- Fórmulas de cálculo
- Períodos de avaliação
- Metas e objetivos

## Integração com APIs

A ferramenta está preparada para integração com APIs de futebol:

### APIs Suportadas
- **API-Football**: Dados de jogadores e partidas
- **Sportmonks**: Estatísticas detalhadas
- **API-Futebol**: Informações de campeonatos brasileiros

### Configuração de APIs
```javascript
// Exemplo de configuração
const apiConfig = {
    'api-football': '0d41f4f585dd1ef5c8c88ff40e8101f2',
    'sportmonks': '9C1Aw3dXY9EYAicXlc1HNmrBepzwHjnVf8XxUNoI34vrjLBTSTIi8jMkBnZi',
    'api-futebol': 'live_6ba894fa6f1c2cb908fe4ae641ce49'
};
```

## Atalhos do Teclado
- **Ctrl+S**: Salvar dados
- **Ctrl+O**: Carregar arquivo
- **Ctrl+E**: Mostrar opções de exportação

## Recursos Técnicos

### Armazenamento
- **LocalStorage**: Salvamento automático no navegador
- **Exportação**: JSON, CSV, TXT
- **Importação**: Arquivos JSON

### Responsividade
- Interface adaptável para desktop e mobile
- Touch-friendly para dispositivos móveis
- Otimizado para diferentes tamanhos de tela

### Validação
- Campos obrigatórios
- Validação de tipos de dados
- Feedback visual para usuário

## Estrutura de Arquivos
```
EA26_Tool/
├── index.html          # Interface principal
├── styles.css          # Estilos e layout
├── script.js           # Funcionalidades JavaScript
├── README.md           # Esta documentação
├── config.json         # Configurações da ferramenta
└── examples/           # Exemplos de uso
    ├── jogadores.json  # Exemplo de dados de jogadores
    ├── gestores.json   # Exemplo de dados de gestores
    └── pontuacao.json  # Exemplo de sistema de pontuação
```

## Personalização

### Temas
A ferramenta suporta personalização visual através do arquivo `styles.css`:
- Cores do tema
- Fontes e tipografia
- Layout e espaçamento
- Animações e transições

### Campos Personalizados
Adicione campos específicos para suas necessidades:
1. Clique em "Adicionar Campo"
2. Defina nome, tipo e opções
3. Configure validações se necessário
4. O campo será adicionado automaticamente

## Suporte e Atualizações

### Versão Atual: 1.0
- Interface completa e funcional
- Sistema de campos dinâmicos
- Exportação em múltiplos formatos
- Integração preparada para APIs

### Próximas Versões
- Sincronização em nuvem
- Relatórios avançados
- Gráficos e visualizações
- Integração direta com APIs

## Licença
Esta ferramenta é fornecida para uso interno e pode ser modificada conforme necessário.

---

**EA-26 - Ferramenta Editável v1.0**  
*Desenvolvida para gestão completa de projetos esportivos*

