"use strict";
const START='2027-01-01', END='2027-06-30', DAYS=181;
const areas=[
{id:'knowledge',realm:'Biblioteca encantada',name:'Inteligência e conhecimento',icon:'📚',desc:'Leitura, curiosidade e expressão'},
{id:'english',realm:'Galeria das línguas',name:'Inglês',icon:'🇬🇧',desc:'Traduções, vocabulário e gramática'},
{id:'memory',realm:'Câmara dos enigmas',name:'Memória e raciocínio',icon:'🧩',desc:'Memorização, lógica e sudoku'},
{id:'focus',realm:'Sala de concentração',name:'Concentração e disciplina',icon:'🎯',desc:'Atenção, prioridades e conclusão'},
{id:'esteem',realm:'A magia que existe em mim',name:'Autoestima',icon:'♥',desc:'Afirmações, autovalorização e coragem'},
{id:'movement',realm:'Jardim do movimento',name:'Movimento e bem-estar',icon:'🌿',desc:'Cardio, resistência, fortalecimento e caminhadas'},
{id:'code',realm:'Laboratório de código',name:'Programação',icon:'⌘',desc:'C, Java, JS, PHP, SQL e HTML'},
{id:'office',realm:'Arquivo encantado',name:'Backoffice',icon:'▤',desc:'Arquivo, processos, Excel e documentos'},
{id:'crochet',realm:'Oficina de fios encantados',name:'Croché',icon:'🧶',desc:'Técnicas e pequenos projetos nos dias livres'}
];
const MONTHS=['Reconhecer o meu valor e rever fundamentos','Treinar a mente e criar rotinas','Construir confiança e resolver problemas','Praticar autonomia e aprofundar competências','Ganhar confiança e melhorar processos','Consolidar e criar um projeto final'];
const affirmations=[
'O meu valor não depende da aprovação de ninguém.','A lealdade que ofereço aos outros também a mereço de mim.','Posso sentir-me sozinha sem concluir que não sou importante.','Posso aprender uma coisa de cada vez.','O meu valor não diminui quando alguém não o reconhece.','É permitido errar e corrigir sem me humilhar.','Tenho o direito de dizer não com respeito.','Não preciso de me comparar para saber que estou a crescer.','Posso receber carinho e elogios sem os desvalorizar.','Uma dificuldade não apaga as capacidades que já tenho.','A minha companhia é digna do meu tempo.','Posso escolher o que me faz bem sem pedir autorização.','Não tenho de provar o meu valor através da produtividade.','A opinião de outra pessoa é uma perspectiva, não uma sentença.','Sou mais do que uma tarefa mal feita.','Posso aprender a confiar nas minhas decisões.','Posso desejar companhia e continuar a cuidar de mim.','Tenho direito a relações com clareza e reciprocidade.','O meu caminho não precisa de acompanhar o de ninguém.','Posso dar espaço às minhas emoções sem deixar que decidam tudo.','Não preciso de antecipar o julgamento de toda a gente.','A coragem pode existir ao lado da insegurança.','Uma pausa não é um fracasso.','Reconheço o esforço que está por trás dos meus resultados.','Estou a aprender a olhar para mim com justiça.','Tenho o direito de ocupar espaço e de expressar uma opinião.','Posso mudar de ideias sem perder a minha identidade.','Há qualidades minhas que merecem ser reconhecidas por mim.','Não preciso de aceitar tudo para ser uma boa pessoa.','Posso construir uma vida que também me entusiasme.','Hoje posso dar um passo pequeno e suficiente.'
];
const motivations=[
'Vê o que conseguiste fazer, mesmo que não tenha ficado perfeito.','Experimenta tratar-te como tratarias alguém de quem gostas.','A mudança é feita de escolhas pequenas; não precisas de resolver tudo hoje.','Quando te comparares, regressa ao teu próprio ponto de partida.','As tuas necessidades merecem atenção, mesmo nos dias difíceis.','Não confundas um resultado com a tua identidade.','A confiança pode começar por uma ação sem garantias.','Reconhece os teus limites sem te punires por eles.','O teu crescimento não precisa de ser visto por outras pessoas.','Não transformes a ausência de alguém numa crítica a ti.','Um erro pode ensinar-te sem te definir.','Celebrar progresso pequeno também é disciplina.','É possível ser sensível e estabelecer limites.','Podes escolher uma tarefa, fazê-la e descansar.','O dia de hoje merece uma oportunidade, independentemente do de ontem.'];
const readings=[
['Neuroplasticidade','O cérebro adapta-se à experiência. Quando praticamos uma habilidade, circuitos nervosos envolvidos nessa tarefa podem tornar-se mais eficientes. Repetir com atenção, descansar e recuperar o que aprendemos favorece a aprendizagem. No entanto, melhorar num exercício não significa automaticamente melhorar em todas as capacidades.','Plasticidade','capacidade de adaptação ou alteração','Que diferença existe entre repetir e praticar com atenção?'],
['O princípio da alavanca','Uma alavanca é uma barra que gira em torno de um ponto de apoio. Quanto maior a distância entre o ponto de apoio e a força aplicada, maior pode ser a sua vantagem mecânica. Uma tesoura e um abre-cápsulas são exemplos de aplicações deste princípio.','Alavanca','mecanismo que permite transmitir ou ampliar uma força','Explica a utilidade de uma alavanca com um exemplo doméstico.'],
['A linguagem dos dados','Uma média resume um conjunto de valores, mas pode esconder extremos. A mediana é o valor central depois de ordenar os dados. Numa lista de salários com um valor muito elevado, a média pode afastar-se bastante da experiência da maioria.','Mediana','valor central de um conjunto de dados ordenados','Quando preferirias usar a mediana em vez da média?'],
['Como nasce uma estrela','Uma estrela pode formar-se quando uma região de uma nuvem de gás e poeira colapsa devido à gravidade. O material aquece à medida que se concentra. Quando a temperatura central é suficiente, a fusão nuclear pode começar, convertendo núcleos leves em outros mais pesados e libertando energia.','Fusão','união de núcleos atómicos que pode libertar energia','Resume o processo em três etapas.'],
['Perspetiva em arte','A perspetiva linear usa linhas que convergem para sugerir profundidade numa superfície plana. Objetos iguais parecem menores quando estão mais afastados. A altura do horizonte indica a altura dos olhos de quem observa.','Convergir','aproximar-se de um ponto comum','Imagina uma estrada em perspetiva. Como representas a distância?'],
['O ciclo da água','A energia solar permite que a água evapore. O vapor arrefece e pode condensar em gotículas ou cristais, formando nuvens. A precipitação devolve água à superfície; parte infiltra-se no solo e parte escorre para rios e oceanos.','Infiltração','entrada gradual de água num material permeável','Ordena quatro etapas do ciclo e descreve uma delas.'],
['A escrita e o arquivo','A escrita permitiu conservar informações sem depender exclusivamente da memória oral. Registos agrícolas, comerciais e administrativos são exemplos de usos antigos. Um documento só é útil se puder ser identificado, interpretado e recuperado quando necessário.','Rastreabilidade','capacidade de acompanhar a origem e o percurso de algo','Relaciona este conceito com o teu trabalho de backoffice.'],
['O efeito de enquadramento','A forma como uma informação é apresentada pode influenciar a nossa decisão. Dizer que nove em cada dez casos tiveram sucesso comunica a mesma proporção que dizer que um em cada dez não teve sucesso. Ainda assim, as duas formulações podem provocar reações diferentes.','Enquadramento','forma de apresentar ou contextualizar informação','Cria um exemplo de duas formulações equivalentes.'],
['A luz e a cor','A luz visível abrange diferentes comprimentos de onda. Um objeto parece verde, por exemplo, quando a luz que chega aos nossos olhos inclui luz verde refletida por esse objeto. A cor percebida depende também da iluminação e do nosso sistema visual.','Comprimento de onda','distância entre pontos equivalentes consecutivos de uma onda','Porque pode o mesmo fio parecer diferente sob duas lâmpadas?'],
['Mapas e escalas','Uma escala 1:1000 indica que uma unidade no mapa corresponde a mil unidades no terreno. As escalas ajudam a transformar distâncias reais em representações manejáveis. Num mapa pequeno, os detalhes precisam de ser selecionados.','Proporção','relação entre duas grandezas','Numa escala 1:1000, quanto representam 3 cm no terreno?'],
['A música e o ritmo','O ritmo organiza acontecimentos sonoros no tempo. A pulsação é uma referência regular, enquanto o ritmo pode incluir durações diferentes e silêncios. Mesmo sem som, é possível representar ritmos através de gestos ou marcas.','Pulsação','referência temporal regular','Descreve a diferença entre pulsação e ritmo sem exemplos musicais protegidos.'],
['O equilíbrio ecológico','Os seres vivos dependem de recursos e interagem entre si. Uma alteração na disponibilidade de alimento pode influenciar populações diferentes ao longo de uma cadeia alimentar. A diversidade de espécies pode contribuir para a capacidade de um ecossistema responder a perturbações.','Resiliência','capacidade de responder e recuperar perante perturbações','Imagina uma alteração num ecossistema e duas consequências possíveis.'],
['O valor da evidência','Uma hipótese é uma explicação provisória que pode ser testada. Observar um caso isolado pode sugerir uma hipótese, mas não basta para provar uma relação geral. Comparações adequadas e resultados reproduzíveis ajudam a avaliar explicações.','Hipótese','proposta explicativa que pode ser testada','Que dados procurarias antes de concluir que um método de arquivo é melhor?'],
['A compressão de dados','Comprimir dados significa representá-los com menos informação armazenada. A compressão sem perdas permite recuperar exatamente o original. A compressão com perdas elimina parte da informação para poupar mais espaço, como pode acontecer em imagens.','Compressão','redução do espaço necessário para representar informação','Que tipo de compressão escolherias para um documento que precisa de ser preservado?'],
['A geometria no croché','Os aumentos permitem expandir o número de pontos de uma peça. O espaçamento desses aumentos influencia a forma obtida. Tensão, fio e tipo de ponto também alteram a curvatura; por isso, uma contagem correta nem sempre garante a forma pretendida.','Curvatura','grau de desvio de uma linha ou superfície relativamente à forma plana','Explica por que motivo uma amostra pode ser útil.'],
['O sistema decimal','O valor de um algarismo depende da posição que ocupa. No número 407, o 4 representa quatro centenas, o 0 indica ausência de dezenas e o 7 representa sete unidades. Esta notação permite escrever muitos valores com apenas dez símbolos.','Posicional','que depende da posição','Explica o papel do zero no número 305.'],
['Verificação de informação','Uma fonte pode ter autoridade num tema e não noutro. Para avaliar uma afirmação, importa saber quem a publicou, quando, que evidência apresenta e se outras fontes independentes a confirmam. Um título convincente não substitui a verificação.','Corroborar','confirmar uma informação com evidência adicional','Dá um exemplo de informação que verificarias antes de partilhar.'],
['A organização do tempo','Dividir uma tarefa grande em ações concretas reduz a ambiguidade. Definir o próximo passo torna mais fácil começar e permite perceber se há dependências externas. Um plano realista reserva espaço para imprevistos.','Dependência','condição em que algo necessita de outro elemento para avançar','Transforma uma tarefa vaga em três ações concretas.'],
['A criptografia','A criptografia usa métodos matemáticos para proteger informação. Cifrar transforma dados legíveis num formato que só pode ser recuperado com as condições ou chaves adequadas. Uma palavra-passe e uma chave criptográfica não são necessariamente a mesma coisa.','Cifrar','transformar dados para dificultar a leitura não autorizada','Distingue cifragem de esconder um ficheiro numa pasta.'],
['A cartografia mental','Um mapa de conceitos mostra relações entre ideias. Ao desenhá-lo, é preciso escolher os conceitos relevantes e explicar como se ligam. Uma lista mostra elementos; um mapa procura também revelar a estrutura entre eles.','Hierarquia','organização por níveis ou relações de precedência','Cria um mapa mental do teu processo de arquivo.'],
['A diferença entre preço e custo','O preço é o valor pedido numa transação. O custo pode incluir tempo, materiais, transporte e outros recursos necessários. Em decisões de compra, olhar apenas para o preço pode ignorar fatores que alteram o custo total.','Custo','recursos necessários para obter ou realizar algo','Dá um exemplo de dois produtos com preços iguais mas custos diferentes.'],
['A perspetiva histórica','Os documentos históricos mostram o passado a partir de contextos particulares. Uma carta pode revelar o ponto de vista de uma pessoa, sem representar o de todas as pessoas da época. Comparar tipos diferentes de fontes ajuda a perceber limitações e contradições.','Contextualizar','situar algo no seu ambiente temporal ou circunstancial','Que perguntas farias ao ler uma carta com cem anos?'],
['As probabilidades','Uma probabilidade descreve a possibilidade de um acontecimento num modelo definido. Ao lançar um dado equilibrado, cada face tem probabilidade de um sexto. Uma sequência de resultados não torna automaticamente mais provável uma face que ainda não apareceu.','Aleatório','que envolve acaso ou distribuição de possibilidades','Explica por que motivo um dado não tem memória.'],
['A energia e a potência','Energia representa a capacidade de realizar trabalho ou produzir alterações. Potência é a taxa a que a energia é utilizada ou transferida. Um aparelho de 1000 watts usado durante uma hora consome 1 quilowatt-hora.','Potência','quantidade de energia transferida por unidade de tempo','Distingue consumir muita energia de fazê-lo rapidamente.'],
['O comportamento das filas','Uma fila surge quando chegam pedidos mais depressa do que podem ser processados. Reduzir atrasos pode exigir melhorar a capacidade, distribuir pedidos ou eliminar etapas desnecessárias. Processar depressa não significa necessariamente processar bem.','Capacidade','quantidade que um sistema consegue suportar ou processar','Relaciona uma fila de documentos com esta explicação.'],
['A comunicação escrita','Uma mensagem profissional eficaz deixa claro o contexto, a ação pretendida e o prazo, quando existe. Frases demasiado vagas podem gerar novos pedidos de esclarecimento. Ser direto não exige abandonar a cortesia.','Conciso','breve, claro e sem informação desnecessária','Escreve um pedido claro de confirmação de um documento.'],
['O pensamento algorítmico','Um algoritmo é uma sequência de passos para resolver um problema. Uma receita de croché, uma lista de instruções e um procedimento administrativo podem ser descritos algoritmicamente. Importa definir entradas, resultados e condições de decisão.','Algoritmo','sequência finita de instruções para atingir um resultado','Descreve em passos como encontrarias uma fatura arquivada.'],
['O contraste na escrita','O contraste torna mais visíveis as diferenças entre ideias. Conectores como contudo, embora e por outro lado ajudam a construir comparações claras. O leitor deve conseguir identificar tanto os argumentos como a relação entre eles.','Contudo','conector que introduz oposição ou ressalva','Escreve duas frases contrastantes sobre um tema que conheças.'],
['A economia circular','Uma abordagem circular procura prolongar a utilização de materiais e reduzir desperdício. Reparar, reutilizar e recuperar recursos são estratégias possíveis. O melhor caminho depende dos materiais, das necessidades e do impacto total do processo.','Reutilização','uso de um objeto ou recurso em nova ocasião','Planeia uma forma de reutilizar restos de fio.'],
['O valor da amostragem','Uma amostra é uma parte de um conjunto maior. Se for selecionada de forma enviesada, pode dar uma imagem distorcida do todo. Em controlos de qualidade, a amostragem complementa verificações sistemáticas, mas não elimina a necessidade de rever casos críticos.','Enviesamento','distorção sistemática de uma avaliação ou seleção','Como escolherias documentos para avaliar uma organização de arquivo?'],
['A acessibilidade digital','Um documento ou página acessível procura reduzir obstáculos à utilização. Títulos claros, contraste suficiente, texto alternativo e navegação por teclado ajudam pessoas com necessidades diferentes. A acessibilidade deve ser considerada desde o início do projeto.','Contraste','diferença perceptível entre elementos visuais','Indica duas melhorias possíveis numa página de formulário.']
];
const esteemPrompts=[
['Reconhecer qualidades','Identifica três qualidades e uma situação concreta que comprove cada uma. Começa pela lealdade, se fizer sentido.'],
['Ver-me pelos meus olhos','Recorda um elogio que alguém te fez. Que evidências conheces que apoiem essa observação?'],
['Separar solidão de valor','Completa: «Sinto falta de ___; isso significa que preciso de ___, não que eu seja ___».'],
['Decidir sem validação','Faz uma decisão pequena segundo a tua preferência e escreve como te sentiste.'],
['Uma resposta justa','Escolhe uma autocrítica e transforma-a numa descrição factual mais respeitadora.'],
['Inventário de progresso','Lista três coisas que já sabes fazer e que antes não sabias.'],
['Elogio sem desculpas','Se surgir um elogio, aceita-o com um obrigada. Se não surgir, escreve um elogio realista a ti.'],
['O meu lado corajoso','Recorda uma situação em que agiste apesar do receio. Que característica demonstraste?'],
['A minha imagem','Identifica um aspeto da tua aparência ou expressão que aprecias, sem comparação com outras pessoas.'],
['Reconhecer esforço','Nomeia uma ação difícil de hoje e o esforço que exigiu, independentemente do resultado.'],
['Um gosto meu','Escreve três atividades que te agradam e escolhe uma para desfrutar.'],
['Lealdade a mim','Em que situação podes ser leal às tuas necessidades sem faltar ao respeito a outra pessoa?'],
['Limites sem culpa','Escreve uma frase para recusar algo que não podes ou não queres fazer.'],
['O meu conhecimento','Explica uma capacidade profissional ou técnica que desenvolveste com prática.'],
['Carta breve','Escreve cinco linhas para uma versão tua que está a ter um dia difícil.'],
['O peso das opiniões','Distingue uma crítica útil de uma opinião que não te ajuda. Que critérios usaste?']
];
const focusPrompts=[
'Escolhe uma tarefa de arquivo, leitura ou estudo. Define o resultado concreto antes de começar.',
'Organiza três prioridades: uma indispensável, uma importante e uma que pode esperar.',
'Escolhe uma tarefa adiada que possas terminar e define o que significa concluída.',
'Desativa notificações não essenciais e prepara o material antes de começares.',
'Divide uma tarefa difícil em três passos e começa apenas pelo primeiro.',
'Regista distrações num papel e volta à tarefa sem te recriminares.',
'Fecha separadores ou aplicações que não são necessários à atividade.',
'Revê uma tarefa já feita e verifica se cumpre a lista de critérios.',
'Escolhe um bloco de trabalho sem alternar entre assuntos.',
'Prepara o espaço de amanhã depois de terminar o bloco de hoje.',
'Identifica uma interrupção recorrente e pensa numa resposta prática.',
'Escolhe a próxima ação de um projeto que está parado.'
];
const words=['ponte','chave','laranja','caderno','vela','moeda','nuvem','tesoura','relógio','folha','janela','livro','agulha','caneca','fita','sapato','pincel','pasta','rio','estrela','lanterna','cesto','carimbo','flor','mapa','moinho','colher','sino','pedra','barco','lápis','óculos','fio','concha','pão','espelho','caixa','botão','garrafa','cadeira','chapéu','castelo'];
function random(seed){let s=(seed+1234567)>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function shuffled(arr,r){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function utc(k){return Date.parse(k+'T00:00:00Z')}
function addDate(k,n){return new Date(utc(k)+n*86400000).toISOString().slice(0,10)}
function dayIndex(k){return Math.round((utc(k)-utc(START))/86400000)}
function weekDay(k){return new Date(utc(k)).getUTCDay()}
function stage(k){return Number(k.slice(5,7))-1}
const NATIONAL_HOLIDAYS=Object.freeze({
 '2027-01-01':'Ano Novo',
 '2027-03-26':'Sexta-feira Santa',
 '2027-03-28':'Domingo de Páscoa',
 '2027-04-25':'Dia da Liberdade',
 '2027-05-01':'Dia do Trabalhador',
 '2027-05-27':'Corpo de Deus',
 '2027-06-10':'Dia de Portugal'
});
function holidayName(k){return NATIONAL_HOLIDAYS[k]||''}
function isWorkDay(k){return !holidayName(k)&&![0,6].includes(weekDay(k))}
function weekdayNumber(k){let n=0;for(let i=0;i<dayIndex(k);i++)if(isWorkDay(addDate(START,i)))n++;return n}
// Sessões introdutórias, sem impacto e com progressão facultativa.
// Original low-impact circuits; the target time is a suggestion, not a requirement.
const movementExercises = {
 march:['Marcha no lugar','Cardio · pernas', 'De pé, levanta alternadamente os pés, com passos baixos, braços soltos e olhar em frente. Alternativa: senta-te e levanta um pé de cada vez.'],
 side:['Passos laterais','Cardio · pernas e coordenação','Dá um passo pequeno para a direita, aproxima o outro pé e repete para a esquerda. Mantém os joelhos suaves; sem saltar. Sentada, aponta alternadamente o pé para cada lado.'],
 heel:['Toques de calcanhar à frente','Cardio · pernas','Toca no chão à frente com um calcanhar, volta ao centro e alterna. Mantém o peso sobre a perna de apoio e os braços relaxados. Podes fazer sentada.'],
 toe:['Toques de ponta do pé atrás','Cardio · pernas e equilíbrio','Junto a um apoio firme, toca com a ponta de um pé ligeiramente atrás e regressa; alterna sem inclinar o tronco. Sentada, toca à frente com cada pé.'],
 knee:['Elevação baixa de joelhos','Cardio · ancas e pernas','Em passos alternados, eleva suavemente um joelho de cada vez sem ultrapassar uma altura confortável. Usa apoio se precisares; pode ser feito sentada.'],
 jack:['Step jacks sem saltos','Cardio · corpo inteiro','Abre um pé de lado enquanto abres os braços até uma altura confortável; fecha e alterna o lado. Mantém sempre um pé no chão. Podes mover apenas os pés ou fazer sentada.'],
 dance:['Passos ao ritmo','Cardio · coordenação','Escolhe música ao teu gosto. Dá dois passos para um lado e dois para o outro, ou marcha no lugar. Mantém o ritmo confortável, sem saltos ou mudanças bruscas.'],
 punch:['Braços alternados e marcha','Cardio · braços e pernas','Enquanto marchas devagar, estende um braço à frente de cada vez até uma posição confortável, sem força, sem pesos nem fechar o punho com tensão. Alternativa: só marchar.'],
 heelkick:['Calcanhar atrás alternado','Cardio · parte posterior da perna','De pé, dobra suavemente um joelho aproximando o calcanhar das nádegas, sem forçar nem arquear as costas; alterna. Apoia-te se precisares ou faz marcha sentada.'],
 chair:['Sentar e levantar','Força · pernas e glúteos','Usa cadeira firme, sem rodas, junto à parede. Pés apoiados, inclina-te ligeiramente em frente, levanta-te devagar e senta-te com controlo. Usa os braços para apoio se precisares. Alternativa: estende as pernas sentada.'],
 squat:['Mini-agachamento com apoio','Força · coxas e glúteos','Junto a uma cadeira estável, flete ligeiramente os joelhos e leva as ancas um pouco atrás, sem descer demasiado. Mantém joelhos alinhados com os pés. Regressa devagar. Podes usar sentar/levantar como alternativa.'],
 calf:['Elevação de calcanhares','Resistência muscular · gémeos','Com os pés apoiados e perto de um suporte estável, eleva ambos os calcanhares devagar e baixa-os com controlo. Sentada, faz o mesmo com os pés no chão.'],
 extend:['Extensão de perna sentada','Força · coxas','Senta-te direita com os pés apoiados, estende uma perna à frente até uma amplitude confortável, pausa brevemente e baixa sem forçar o joelho. Alterna.'],
 sideleg:['Elevação lateral da perna','Força · ancas e glúteos','Apoia-te numa cadeira firme. Levanta uma perna ligeiramente para o lado, mantém o tronco direito e baixa com controlo. Repete do outro lado. Sentada, afasta o pé para o lado e regressa.'],
 backleg:['Elevação de perna atrás','Força · glúteos e ancas','Junto a apoio firme, leva uma perna um pouco atrás sem dobrar o tronco nem arquear as costas. Regressa devagar e alterna. Se for desconfortável, faz extensão de perna sentada.'],
 wall:['Flexão na parede','Força · peito, ombros e braços','Se mãos e pulsos estiverem confortáveis, pousa as palmas na parede à altura dos ombros. Pés próximos da parede, dobra os cotovelos suavemente e volta. Evita forçar dedos/pulsos. Alternativa sem carga nas mãos: aproximação das omoplatas.'],
 curl:['Flexão de cotovelos sem pesos','Resistência · braços','Sentada ou de pé, mantém cotovelos junto ao corpo. Dobra-os e estende-os devagar, com mãos descontraídas. Não apertes os punhos. Não é necessário segurar objetos.'],
 scapula:['Aproximação das omoplatas','Força postural · parte superior das costas','Senta-te ou permanece de pé com ombros baixos. Aproxima suavemente as omoplatas, mantém um instante enquanto respiras e relaxa. Não eleves os ombros.'],
 raise:['Elevação frontal de braços','Resistência · ombros','Sentada ou de pé, eleva os braços à frente até à altura confortável (abaixo dos ombros, se necessário) e baixa devagar. Mantém o pescoço relaxado, mãos soltas e sem pesos.'],
 core:['Ativação abdominal sentada','Fortalecimento · zona abdominal','Senta-te direita com os pés apoiados. Ao expirar, contrai suavemente o abdómen durante alguns segundos mantendo a respiração, sem encolher os ombros. Relaxa completamente entre repetições.'],
 coremarch:['Marcha sentada com controlo','Fortalecimento · abdómen e ancas','Com os pés no chão e tronco direito, levanta um joelho um pouco, baixa devagar e alterna. Mantém a respiração natural sem inclinar as costas.'],
 weight:['Transferência suave de peso','Equilíbrio e coordenação','Com os pés afastados e perto de apoio estável, passa suavemente o peso de um pé para o outro, mantendo ambos no chão. Sentada, passa alternadamente o apoio de um pé para o outro.'],
 reach:['Alcance alternado sentado','Mobilidade · braços e tronco','Sentada com pés apoiados, estende um braço à frente numa amplitude cómoda, volta ao centro e alterna. Não forces o tronco; respira normalmente.'],
 shoulders:['Mobilidade dos ombros','Recuperação · parte superior do corpo','Faz círculos pequenos dos ombros para trás e para a frente. Mantém a cabeça numa posição natural e a mandíbula relaxada.'],
 ankle:['Mobilidade dos tornozelos','Recuperação · pés e gémeos','Sentada, eleva as pontas dos pés e depois os calcanhares, lentamente. Faz pequenos círculos com cada tornozelo se te for confortável.']
};
const movementCardioCircuits=[
 ['march','side','heel','jack'],['knee','side','punch','heel'],['march','toe','jack','heelkick'],['dance','heel','side','knee'],['march','punch','toe','side'],['jack','heelkick','knee','dance']
];
const movementStrengthCircuits=[
 ['chair','extend','calf','scapula'],['squat','sideleg','calf','wall'],['chair','backleg','extend','curl'],['squat','sideleg','calf','raise'],
 ['wall','curl','backleg','core'],['scapula','raise','sideleg','coremarch'],['wall','scapula','chair','core'],['curl','raise','backleg','coremarch']
];
function movementPlan(k){
 const m=stage(k),day=weekDay(k),n=dayIndex(k),week=Math.floor(n/7),spring=k>='2027-03-21';
 const reps=[5,6,7,8,8,10][m],workSec=[30,30,35,40,40,45][m],restSec=[30,30,30,30,25,25][m],rounds=[1,1,1,2,2,2][m],mins=[7,9,10,12,15,18][m],walkMins=m===2?10:m===3?12:m===4?15:20;
 const warm='Começa por 1–2 minutos de marcha leve (de pé ou sentada) e movimentos suaves de ombros. Abranda no final da sessão.';
 const finish=' O tempo é apenas uma referência. Faz pausas, reduz movimentos ou termina antes; não precisas de completar tudo.';
 let title,body,category,target,duration=mins,walking=false,ids,mode;
 if(day===0){
  category='Recuperação';title='Domingo de recuperação ativa';duration=5;target='Mobilidade e descanso';mode='mobility';ids=['shoulders','ankle','reach'];
  body='Hoje é um dia mais tranquilo. Faz apenas alguns movimentos suaves, de acordo com o teu conforto, ou opta por descansar. Não compenses sessões em falta.'+finish;
 }else if(day===1||day===4){
  category=day===1?'Resistência muscular':'Fortalecimento / tonificação';title=day===1?'Resistência muscular · circuito de corpo inteiro':'Fortalecimento e tonificação · braços, ancas e core';target=day===1?'Pernas, glúteos, costas e parte superior':'Braços, postura, glúteos e zona abdominal';mode='strength';ids=movementStrengthCircuits[(day===1?0:4)+(week%4)];
  body=warm+' Faz os exercícios abaixo com movimentos lentos e controlados. Descansa 30–60 segundos entre exercícios; respira normalmente durante o esforço. '+(rounds===1?'Uma ronda é suficiente.':'Começa por uma ronda; se já a toleras bem, podes repetir uma segunda após 1–2 minutos de descanso.')+finish;
 }else if(day===3){
  category='Mobilidade e core';title='Postura, equilíbrio e abdómen';target='Core, coordenação e mobilidade';mode='mobility';ids=week%2?['weight','coremarch','scapula','reach']:['core','weight','reach','ankle'];
  body=warm+' Hoje escolhe uma intensidade leve, para recuperar das outras sessões. Mantém sempre um apoio disponível e faz uma ronda, sentada se preferires. Descansa entre os movimentos.'+finish;
 }else{
  category=day===5?'Cardio + resistência aeróbica':'Cardio de baixo impacto';title=n===0?'Primeiro movimento do ano · cardio':'Cardio em casa · circuito sem saltos';target='Coração, respiração e resistência';mode='cardio';ids=movementCardioCircuits[(week*3+(day===2?0:day===5?1:2))%movementCardioCircuits.length];
  if(spring&&[2,5,6].includes(day)){walking=true;duration=walkMins;title='Caminhada ao teu ritmo ou circuito de cardio';}
  body=warm+' Alterna os exercícios abaixo: '+workSec+' segundos por movimento, com '+restSec+' segundos de pausa (ou mais, se precisares). '+(rounds===1?'Faz uma ronda; se terminares antes, não precisas de preencher o tempo.':'Faz uma ronda e experimenta outra apenas se te sentires confortável. Descansa entre rondas.')+' Mantém uma intensidade que te permita conversar, sem ficar ofegante. '+(walking?'Se o tempo estiver agradável, em vez do circuito podes fazer uma caminhada de cerca de '+duration+' minutos num percurso plano e seguro, começando e terminando devagar. Se houver chuva, vento, calor excessivo ou escuro, o circuito é a tua alternativa dentro de casa. Não precisas de fazer ambos.':'Sem saltos nem corrida; podes fazer a versão sentada.')+finish;
 }
 const steps=ids.map(id=>{let [name,muscles,how]=movementExercises[id],dose=mode==='cardio'?workSec+' s · pausa '+restSec+' s':mode==='strength'?reps+' repetições'+(['extend','sideleg','backleg','coremarch'].includes(id)?' por lado':''):id==='weight'||id==='coremarch'||id==='reach'? '5 por lado':'5 movimentos suaves';return{id,name,muscles,how,dose}});
 const workout={category,target,mode,steps,rounds:mode==='mobility'?1:rounds,walking,walkMins:walking?walkMins:0,rest:mode==='strength'?'30–60 s':mode==='cardio'?restSec+' s':'Quando precisares',duration};
 const mobility=[
  ['Ombros e braços','Sentada ou de pé, relaxa os ombros. Faz 5 círculos lentos para trás e 5 para a frente. Depois, aproxima levemente as omoplatas 5 vezes. Sem elevar os braços acima do que for confortável.'],
  ['Tornozelos e pés','Senta-te com os pés no chão. Levanta os calcanhares e pousa-os 5 vezes; depois levanta as pontas dos pés 5 vezes. Faz 5 círculos pequenos com cada tornozelo, sem forçar.'],
  ['Alongamento gentil das pernas','Sentada, estende uma perna, mantendo o calcanhar no chão. Se for confortável, inclina ligeiramente o tronco em frente, com as costas direitas, até notar uma tensão suave. Mantém 10 segundos e muda de perna. Repete uma vez, sem dor.'],
  ['Mobilidade do pescoço e ombros','Senta-te com os ombros relaxados. Vira lentamente a cabeça para a direita, só até onde for confortável, volta ao centro e repete à esquerda. Faz 3 de cada lado. Termina com 5 círculos de ombros.'],
  ['Pausa ativa na cadeira','Sentada com as costas direitas, eleva um pé de cada vez durante 30 segundos. Estica suavemente os dedos das mãos, sem os forçar. Faz 5 movimentos leves dos ombros para trás.'],
  ['Voltar à calma','Abranda e senta-te, se preferires. Apoia os pés no chão, relaxa os ombros e respira normalmente. Faz 5 elevações suaves dos calcanhares. Descansa o tempo que precisares.'],
  ['Mobilidade suave do tronco','Sentada, pousa as mãos nas coxas. Vira o peito ligeiramente para a direita, mantendo as ancas quietas, e volta ao centro. Repete 3 vezes por lado, apenas numa amplitude confortável. Finaliza relaxando os ombros.']
 ][(n+Math.floor(n/7))%7];

 return{title:title+' · '+duration+' min',body,duration,walking,workout,category,mobilityTitle:mobility[0]+' · 2 min',mobilityBody:mobility[1]+' Não forces nenhum movimento. Podes descansar antes de terminar.',agenda:walking?'Caminhada '+duration+' min ou cardio em casa':category+' · '+duration+' min em casa'};
}
function focusTasks(k,working=isWorkDay(k)){
 const n=dayIndex(k),m=stage(k);
 if(working)return [
  {area:'focus',id:'focus',title:'Concentração · 20 minutos',body:focusPrompts[(n+m)%focusPrompts.length]+' Trabalha sem usar o telemóvel para outras atividades. Assim que surgir uma distração, regressa à tarefa.',timer:20,prompt:'Qual a tarefa? O que consegui?'},
  {area:'focus',id:'finish',title:'Terminar antes de mudar',body:'Define uma tarefa pequena '+['de organização','de estudo','do teu projeto','de arquivo ou revisão','de escrita','que tens adiado'][n%6]+'. Escreve o resultado esperado, conclui-a e só depois inicia outra.',prompt:'Tarefa e resultado'}
 ];
 const project=crochet(k)[0].replace(/^Técnica: |^Projeto de domingo — |^Projeto: /,'');
 return [
  {area:'focus',id:'focus',title:'Croché com concentração · 20 minutos',body:'O desafio de croché de hoje é «'+project+'». Abre a área Croché para veres a receita e os materiais. Podes também continuar a tua própria peça.\n\n1. Prepara o material e marca o sítio onde estás.\n2. Escolhe uma etapa pequena da receita: uma carreira, uma volta ou um acabamento.\n3. Inicia o temporizador partilhado e pratica sem alternar tarefas. Se te distraíres, regressa à peça.\n4. Quando terminares, marca o ponto de retoma. Faz uma pausa quando precisares; não é necessário acabar a peça.',timer:20,sharedAnswer:'crochet',prompt:'A minha peça, etapa realizada e pequena conquista'},
  {area:'focus',id:'finish',title:'Terminar um pequeno passo de croché',body:'Usa a mesma sessão, sem começar um novo bloco. Confirma a carreira, volta ou acabamento que escolheste. Se não o terminares, deixa o marcador no ponto de retoma e identifica o próximo passo. Podes reconhecer o progresso mesmo que a peça fique por terminar.',prompt:'Próximo passo, se quiseres registar'}
 ];
}
function dateTasks(k,working=isWorkDay(k)){const n=dayIndex(k),m=stage(k),weekend=[0,6].includes(weekDay(k)),r=random(n*971+65),lesson=readings[n%readings.length],topic=esteemPrompts[(n*5+Math.floor(n/16))%esteemPrompts.length],movement=movementPlan(k);
 const task=(area,id,title,body,more={})=>({area,id,title,body,...more});
 let a=[
 task('knowledge','read','Leitura ativa · 15 minutos',lesson[0]+'\n'+lesson[1]+'\n\n'+['Distingue a ideia central de um pormenor.','Identifica duas relações de causa e efeito, quando existirem.','Procura uma aplicação do tema na tua vida.','Identifica uma questão que o texto não responde.','Compara o tema com um conhecimento que adquiriste antes.','Explica a ideia a alguém que nunca ouviu falar do tema.'][m]+'\n\nLê o texto com atenção. Usa o tempo restante para ler 15 minutos no total de um livro ou artigo à tua escolha. Fecha o texto e escreve as ideias principais.',{timer:15,answer:'Ideias de referência: '+lesson[1],prompt:'Resume sem consultar.'}),
 task('knowledge','word','Vocabulário: '+lesson[2],lesson[2]+': '+lesson[3]+'. Escreve uma definição pelas tuas palavras e '+(m<2?'duas frases':'três frases, incluindo uma em contexto profissional')+'.',{prompt:'A minha definição e frases'}),
 task('knowledge','explore','Curiosidade e expressão',lesson[4]+'\n'+['Explica em cinco frases.','Explica como se estivesses a ensinar uma colega.','Apresenta um exemplo e uma limitação.','Formula duas perguntas e tenta responder a uma.','Relaciona o tema com uma área nova.','Defende uma ideia e apresenta uma ressalva.'][m],{prompt:'A minha resposta'}),
 task('memory','recall','Recordar o dia anterior',n===0?'Sem consultar notas, escreve três conhecimentos que já tinhas antes de começar o percurso.':'Escreve três coisas que aprendeste ontem e depois compara com os teus registos.',{prompt:'O que recordo'}),
 task('memory','list','Memória de palavras', 'Observa a lista durante '+(m<2?45:30)+' segundos, tapa-a e escreve as palavras de que te recordas. A ordem não é obrigatória.',{memory:shuffled(words,r).slice(0,Math.min(12,6+m)),seconds:m<2?45:30}),
 task('memory','logic','Raciocínio sem internet','Resolve antes de consultar a solução.',logic(n,m,r)),
 task('memory','puzzle',n%3===0?'Sudoku 4×4':n%3===1?'Palavras cruzadas':'Enigma de vocabulário',n%3===0?'Completa o sudoku 4×4: cada linha, coluna e bloco 2×2 deve conter os números de 1 a 4 sem repetição.':n%3===1?'Resolve as duas pistas: as palavras encontram-se numa letra em comum.':'Descobre a palavra através da pista.',n%3===0?{sudoku:sudoku(n,m)}:n%3===1?{crossword:crossword(n)}:wordPuzzle(n)),
 ...focusTasks(k,working),
 ...englishTasks(k),
 task('esteem','affirm','Afirmação e mensagem do dia',affirmations[n%affirmations.length]+'\n\n'+motivations[(n*7+m)%motivations.length],{prompt:'Que parte desta afirmação consigo pôr em prática?' }),
 task('esteem','esteem','Desafio: '+topic[0],topic[1],{prompt:'A minha reflexão'}),
 task('esteem','courage','Pequeno ato de confiança',['Expressa uma preferência sem pedir desculpa por tê-la.','Faz uma escolha de roupa ou atividade de acordo com o teu gosto.','Identifica uma coisa que fizeste bem sem a minimizar.','Formula uma opinião num contexto seguro.','Faz um plano agradável para ti, sem depender de convite.','Se receberes uma opinião discordante, lembra-te de que não precisas de concordar.'][n%6],{prompt:'O que aconteceu e como me senti?'}),
 task('movement','move-main',movement.title,movement.body,{timer:movement.duration,workout:movement.workout,prompt:'Registo opcional: quantos minutos fiz, como me senti e o que adaptei?'}),
 task('movement','move-reset',movement.mobilityTitle,movement.mobilityBody,{timer:2,prompt:'Registo opcional: senti-me confortável?'})];
 if(!working){a.push(task('crochet','crochet',...crochet(k)));}else{a.push(task('code','code','Desafio de programação','Resolve o exercício, usa a pista se precisares e consulta a explicação detalhada.',{program:program(k)}));a.push(task('office','office','Simulação de backoffice','Analisa o caso fictício antes de ler a solução.',{office:officeCase(k)}));}
 if(m===0){
   const ch=JAN_BOOK.chapters[n];
   if(ch){
     a[0]=task('knowledge','read','Capítulo '+(n+1)+' · '+ch.title,'Lê o capítulo com atenção. Depois, sem voltar imediatamente ao texto, escreve o teu resumo.',{book:{title:JAN_BOOK.title,number:n+1,total:JAN_BOOK.chapters.length,chapter:ch}});
     a[1]=task('knowledge','word','Vocabulário do capítulo','Explica pelas tuas palavras o significado dos dois termos e cria uma frase com cada um.',{bookWords:ch.words,prompt:'A minha definição e frases'});
     a[2]=task('knowledge','explore','Compreensão e interpretação','Responde primeiro sem consultar o capítulo. Compara depois com as respostas de referência.',{bookQuiz:ch.questions});
   }
 }
 return a;
}
function logic(n,m,r){let a=3+Math.floor(r()*12)+m*3,b=3+Math.floor(r()*9),c=2+Math.floor(r()*7);switch(n%5){
case 0:return{body:'Uma sequência começa por '+[a,a+b,a+2*b,a+3*b].join(', ')+'. Qual é o próximo número? Explica a regra.',solution:String(a+4*b),answer:'A diferença entre termos é sempre '+b+'. Soma '+b+' ao último termo: '+(a+4*b)+'.'};
case 1:return{body:'Há '+a+' pastas com '+b+' documentos cada. Foram retirados '+c+' documentos. Quantos ficam?',solution:String(a*b-c),answer:'Multiplica '+a+' por '+b+' para obter '+a*b+'. Retira '+c+': '+(a*b-c)+'.'};
case 2:return{body:'Um valor de '+a*20+' € tem um desconto de '+b*5+'%. Qual o valor final em euros?',solution:String(a*20*(100-b*5)/100),answer:'Calcula o desconto: '+a*20+' × '+b*5+'/100 = '+a*b+' €. Subtrai: '+a*20+' − '+a*b+' = '+(a*20-a*b)+' €.'};
case 3:return{body:'Ana termina antes de Bruno. Carla termina depois de Bruno. Daniela termina antes de Ana. Quem termina em primeiro lugar?',solution:'Daniela',answer:'A ordem compatível é Daniela → Ana → Bruno → Carla. Daniela precede as outras três.'};
default:return{body:'Descobre o próximo número: '+[a,a+b,a+b*2+c,a+b*3+c*3,a+b*4+c*6].join(', ')+'.',solution:String(a+b*5+c*10),answer:'Os intervalos são '+[b,b+c,b+2*c,b+3*c].join(', ')+'. Crescem '+c+' a cada passo. O intervalo seguinte é '+(b+4*c)+'; resultado: '+(a+b*5+c*10)+'.'};}}
function wordPuzzle(n){let w=readings[(n*7)%readings.length];return{body:'Pista: '+w[3]+'.\nA palavra tem '+w[2].length+' caracteres e começa por '+w[2][0]+'. (Acentos não são obrigatórios.)',solution:w[2],answer:'A resposta é '+w[2]+'. '+w[3]+'.'};}

const crossWords=[['ARQUIVO','Conjunto organizado de documentos'],['FATURA','Documento que regista uma venda ou prestação'],['PASTA','Objeto ou diretório para guardar documentos'],['DADOS','Elementos de informação'],['PRAZO','Limite de tempo para realizar uma ação'],['CHAVE','Objeto para abrir uma fechadura'],['MOTOR','Máquina que transforma energia em movimento'],['LIVRO','Conjunto de páginas encadernadas'],['FOLHA','Parte da planta ou unidade de papel'],['AGULHA','Instrumento usado para costurar ou crochetar'],['CROCHE','Técnica de criar tecido com uma agulha de gancho'],['PONTO','Unidade de uma malha ou sinal de pontuação'],['CORRENTE','Sequência inicial de pontos no croché'],['MAPA','Representação de um território'],['PLANETA','Corpo celeste que orbita uma estrela'],['NUVEM','Conjunto de gotículas ou cristais na atmosfera'],['OCEANO','Grande massa de água salgada'],['FLORESTA','Terreno com muitas árvores'],['ENERGIA','Capacidade de produzir transformações ou realizar trabalho'],['TEMPO','Grandeza associada à duração dos acontecimentos'],['CLASSE','Molde de objetos na programação orientada a objetos'],['ARRAY','Estrutura de elementos indexados'],['CAMPO','Coluna ou atributo num conjunto de registos'],['TABELA','Estrutura organizada em linhas e colunas'],['CICLO','Conjunto de ações que se repetem'],['TESTE','Ação para verificar um comportamento ou resultado'],['LIMITE','Fronteira ou valor máximo permitido'],['CALMA','Estado de tranquilidade'],['CORAGEM','Capacidade de agir apesar do receio'],['RESPEITO','Consideração pelos direitos e limites dos outros'],['FOCO','Atenção orientada para uma tarefa'],['AGENDA','Instrumento de planeamento de datas e tarefas']];
function crossword(n){
 let r=random(n*573+9),pairs=shuffled(crossWords,r),h=pairs[0],v=null,hi=0,vi=0;
 outer:for(let candidate of pairs.slice(1))for(let a of shuffled([...h[0]].map((_,i)=>i),r))for(let b=0;b<candidate[0].length;b++)if(h[0][a]===candidate[0][b]){v=candidate;hi=a;vi=b;break outer}
 let rows=v[0].length,cols=h[0].length,cells={};for(let x=0;x<cols;x++)cells[vi*cols+x]=h[0][x];for(let y=0;y<rows;y++)cells[y*cols+hi]=v[0][y];
 return{rows,cols,cells,hint1:h[1],hint2:v[1],horizontal:h[0],vertical:v[0],hi,vi};
}

function sudoku(n,m){const r=random(n+873),sym=shuffled([1,2,3,4],r),rows=shuffled([0,2],r).flatMap(x=>shuffled([x,x+1],r)),cols=shuffled([0,2],r).flatMap(x=>shuffled([x,x+1],r)),sol=rows.flatMap(y=>cols.map(x=>sym[(x+2*y+Math.floor(y/2))%4])),given=[...sol];function count(a){let i=a.indexOf(0);if(i<0)return 1;let y=i>>2,x=i%4,total=0;for(let v=1;v<=4;v++){if(a.some((o,j)=>o===v&&(j>>2===y||j%4===x||((j>>3)===(i>>3)&&Math.floor(j%4/2)===Math.floor(x/2)))))continue;a[i]=v;total+=count(a);a[i]=0;if(total>1)return total}return total}
 let target=m<2?6:m<4?8:10,removed=0;for(let i of shuffled([...Array(16).keys()],r)){let v=given[i];given[i]=0;if(count([...given])!==1)given[i]=v;else if(++removed>=target)break}return{given,sol};}
const LANGS=['C','Java','JavaScript','PHP','SQL','HTML'];
function program(k,requested){let w=weekdayNumber(k),m=stage(k),day=dayIndex(k),lang=requested||LANGS[w%6],level=Math.floor(m/2),r=random(day*187+LANGS.indexOf(lang)*13),a=2+Math.floor(r()*8),b=a+4+Math.floor(r()*15),c=3+Math.floor(r()*11),name=['Arquivo','Faturas','Registos','Orçamentos','Processos','Inventário'][day%6],x={lang,level:['Fundamentos','Consolidação','Aplicação prática'][level]};
const pack=(title,goal,hint,code,steps,tests,errors,extra)=>({...x,title,goal,hint,code,steps,tests,errors,extra}); 
if(lang==='JavaScript'){
if(level===0)return pack('Percentagem de '+name.toLowerCase(),'Cria uma função que receba concluídas e total. Calcula a percentagem; se o total for zero, devolve 0. Testa com '+a+' e '+b+'.','Uma percentagem é parte ÷ total × 100. Trata primeiro o total zero.',`function progresso(concluidas, total) {
  if (total === 0) return 0;
  return (concluidas / total) * 100;
}
console.log(progresso(${a}, ${b}).toFixed(2));`,['function declara uma função reutilizável. concluídas e total são os valores recebidos como parâmetros; não são variáveis fixas.','A condição total === 0 compara valor e tipo; return termina imediatamente a execução da função no caso especial.','Na última linha da função, a divisão produz uma fração e a multiplicação transforma-a em percentagem.','toFixed(2) formata o número em texto com duas casas decimais; o cálculo continua separado da apresentação. console.log mostra na consola.'],['progresso('+a+', '+b+') ≈ '+(a/b*100).toFixed(2),'progresso(0, 0) = 0','progresso(4, 4) = 100'],['Esquecer o return devolve undefined.','Dividir por zero produz Infinity ou NaN.','A função assume entradas válidas, com 0 ≤ concluídas ≤ total.'], 'Valida entradas negativas ou superiores ao total.');
if(level===1)return pack('Filtrar processos pendentes','Cria um array de três objetos e obtém os processos com estado pendente e prioridade igual ou superior a '+a+'.','filter percorre o array e conserva elementos cuja condição é verdadeira.',`const processos = [
  { titulo: "${name}", pendente: true, prioridade: ${a} },
  { titulo: "Revisão", pendente: false, prioridade: ${b} },
  { titulo: "Digitalizar", pendente: true, prioridade: ${a-1} }
];
const urgentes = processos.filter(p => p.pendente && p.prioridade >= ${a});
console.log(urgentes.map(p => p.titulo));`,['Cada objeto reúne propriedades nomeadas; o array guarda objetos do mesmo tipo de tarefa.','filter chama a função de seta para cada elemento. p representa o objeto atual.','&& exige que as duas condições sejam verdadeiras. >= inclui o valor limite.','map transforma os resultados em nomes sem modificar o array original.'],['Resultado: ["'+name+'"]','Revisão fica fora por não estar pendente.','Digitalizar fica fora por prioridade insuficiente.'],['Usar = numa condição atribui um valor em vez de comparar.','Confundir filter (selecionar) com map (transformar).'],'Ordena os resultados por prioridade decrescente sem alterar o array original.');
return pack('Guardar uma lista de '+name.toLowerCase(),'Cria uma função para guardar e recuperar uma lista no localStorage do navegador. Mostra o estado da tarefa.', 'localStorage guarda texto. JSON.stringify converte objetos em texto; JSON.parse faz o contrário.',`const chave = "treino-${day}";
function guardar(tarefas) {
  localStorage.setItem(chave, JSON.stringify(tarefas));
}
function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(chave) || "[]");
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}
guardar([{ titulo: "${name}", concluida: false }]);
console.log(carregar());`,['A chave distingue esta lista das outras entradas de armazenamento.','guardar recebe uma lista e converte-a para JSON. O browser guarda a string na origem atual.','getItem pode devolver null; || usa um array vazio como fallback.','JSON.parse reconstrói o objeto; Array.isArray verifica a estrutura mínima.','try/catch permite lidar com JSON inválido sem assumir que todos os dados estão corretos.','Os dados ficam no navegador, não num servidor, e não devem conter informação profissional real.'],['carregar() após guardar devolve um array de um elemento.','Sem chave existente, devolve [].'],['Guardar diretamente objetos resulta em texto pouco útil.','Não colocar credenciais ou documentos confidenciais no localStorage.','setItem também pode falhar se não houver espaço.'],'Acrescenta uma função para atualizar uma tarefa pelo seu identificador.');
}
if(lang==='C'){
if(level===0)return pack('Maior número','Escreve um programa que leia três inteiros e apresente o maior. Testa com '+a+', '+b+' e '+c+'.','Começa por assumir que o primeiro número é o maior. Compara os outros dois.',`#include <stdio.h>
int main(void) {
    int a, b, c, maior;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 1;
    maior = a;
    if (b > maior) maior = b;
    if (c > maior) maior = c;
    printf("%d\\n", maior);
    return 0;
}`,['#include disponibiliza as declarações de scanf e printf. main é o ponto de entrada.','int declara variáveis inteiras. & entrega os endereços de memória onde scanf escreve valores.','scanf devolve o número de conversões bem-sucedidas; o programa termina com código 1 se não ler três.','maior começa com a; cada if só atualiza a variável quando encontra um valor superior.','printf usa %d para apresentar um inteiro; \\n quebra a linha. return 0 indica conclusão normal.'],['Entrada '+a+' '+b+' '+c+' → '+Math.max(a,b,c),'Entrada -8 -2 -5 → -2'],['Inicializar maior a zero falha com valores negativos.','Esquecer & em scanf para variáveis int.'],'Calcula também o menor e a média usando double.');
if(level===1)return pack('Contar elementos aprovados','Usa um array com '+a+', '+b+', '+c+' e '+(c+5)+' e conta os elementos iguais ou maiores que '+a+'.','Um contador começa em zero. Percorre índices de 0 até tamanho−1.',`#include <stdio.h>
int main(void) {
    int valores[] = {${a}, ${b}, ${c}, ${c+5}};
    int tamanho = sizeof valores / sizeof valores[0];
    int contagem = 0;
    for (int i = 0; i < tamanho; i++) {
        if (valores[i] >= ${a}) contagem++;
    }
    printf("%d\\n", contagem);
    return 0;
}`,['O array contém inteiros consecutivos na memória.','sizeof valores mede bytes de todo o array; sizeof valores[0] mede bytes de um elemento. A divisão dá o número de elementos neste âmbito.','O ciclo for define início, condição e incremento. Começa no índice 0.','valores[i] consulta o elemento atual. >= inclui a igualdade e contagem++ acrescenta um.','printf apresenta a contagem final.'],['Resultado: '+[a,b,c,c+5].filter(v=>v>=a).length,'Para um limite acima de todos os valores, resultado 0.'],['Usar i <= tamanho acede fora do array.','Calcular sizeof desta forma num parâmetro de função não dá o tamanho original.'],'Cria uma função que recebe o array, comprimento e limite.');
return pack('Registos administrativos com struct','Define uma estrutura Registo com referência e estado, cria dois registos e conta os pendentes.', 'Uma struct agrupa campos relacionados; um array permite percorrer vários registos.',`#include <stdio.h>
typedef struct {
    int referencia;
    int concluido;
} Registo;
int main(void) {
    Registo registos[] = {{${100+day}, 0}, {${101+day}, 1}};
    int pendentes = 0;
    for (int i = 0; i < 2; i++) {
        if (!registos[i].concluido) pendentes++;
    }
    printf("Pendentes: %d\\n", pendentes);
    return 0;
}`,['typedef cria o nome Registo para o tipo struct. Os campos são inteiros.','Cada elemento do array guarda uma referência e um estado: 0 é pendente e 1 significa concluído.','O operador . permite aceder a um campo de uma estrutura.','! inverte a condição: !0 é verdadeiro; !1 é falso.','O ciclo conta as ocorrências pendentes sem alterar os dados originais.'],['Resultado: Pendentes: 1','Se ambos os estados forem 0, resultado 2.'],['Referir campos sem o operador ponto.','Assumir que qualquer inteiro é um estado válido; na prática valida 0 ou 1.'],'Acrescenta uma função que procure um registo pela referência.');
}
if(lang==='Java'){
if(level===0)return pack('Calcular valor de documentos','Cria um programa que calcule o valor de '+a+' unidades a '+b+' euros e imprima o total.', 'Usa variáveis int para quantidade e preço do exemplo e multiplica.',`public class Main {
    public static void main(String[] args) {
        int quantidade = ${a};
        int preco = ${b};
        int total = quantidade * preco;
        System.out.println("Total: " + total);
    }
}`,['public class Main define a classe; guarda o código em Main.java.','main é o método de entrada; static permite chamá-lo sem criar um objeto; void indica que não devolve valor.','int declara inteiros. quantidade * preco multiplica os dois valores.','System.out.println imprime uma mensagem; + concatena texto e número quando um operando é String.'],['Total: '+a*b,'Se quantidade = 0, total = 0.'],['Confundir nome da classe com o do ficheiro.','Usar int para euros com cêntimos; valores monetários reais requerem representação decimal adequada, como BigDecimal.'],'Acrescenta uma validação para quantidades negativas.');
if(level===1)return pack('Classe Tarefa','Representa uma tarefa de '+name.toLowerCase()+' com título, estado inicial e método concluir. Cria um objeto e verifica o estado.', 'Uma classe serve de molde; um construtor inicializa cada objeto.',`public class Main {
    static class Tarefa {
        private final String titulo;
        private boolean concluida;
        Tarefa(String titulo) {
            this.titulo = titulo;
            this.concluida = false;
        }
        void concluir() { concluida = true; }
        boolean estaConcluida() { return concluida; }
    }
    public static void main(String[] args) {
        Tarefa t = new Tarefa("${name}");
        t.concluir();
        System.out.println(t.estaConcluida());
    }
}`,['A classe interna Tarefa define dados e comportamento. private protege os atributos; final impede redefinir o título.','O construtor tem o nome da classe e não tem tipo de retorno. this.titulo distingue o atributo do parâmetro.','boolean guarda true ou false. concluir é um método que altera o estado.','estaConcluida devolve o estado sem o modificar; new cria uma instância.','main chama os métodos sobre t através do operador ponto.'],['Saída: true','Antes de concluir(), estaConcluida() devolve false.'],['Declarar o construtor como void torna-o um método.','Esquecer new ao criar o objeto.'],'Cria um método reabrir() e um getter para titulo.');
return pack('Lista de prioridades','Cria uma lista de referências e seleciona as que são superiores a '+(100+day)+'.','Usa ArrayList ou List e um ciclo for-each.',`import java.util.List;
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        List<Integer> referencias = List.of(${100+day}, ${101+day}, ${102+day});
        List<Integer> resultado = new ArrayList<>();
        for (int ref : referencias) {
            if (ref > ${100+day}) resultado.add(ref);
        }
        System.out.println(resultado);
    }
}`,['Os imports disponibilizam List e ArrayList da biblioteca padrão.','List<Integer> é uma lista tipada de objetos Integer; List.of cria uma lista não modificável.','ArrayList cria uma lista mutável para os resultados. Operador <> infere o tipo.','O for-each itera os valores sem gerir índices.','add adiciona à nova lista quando a condição é verdadeira.'],['Resultado: ['+(101+day)+', '+(102+day)+']'],['Tentar adicionar à lista criada com List.of gera uma exceção.','List.of requer Java 9 ou posterior.'],'Cria um método estático que receba a lista e o limite.');
}
if(lang==='PHP'){
if(level===0)return pack('Validar referência de '+name.toLowerCase(),'Recebe o campo referencia num pedido POST e rejeita texto vazio. Mostra a referência de forma segura em HTML.', 'Usa ?? para valor por omissão, trim para espaços e htmlspecialchars para apresentação.',`<?php
$ref = $_POST['referencia'] ?? '';
$ref = is_string($ref) ? trim($ref) : '';
if ($ref === '') {
    echo 'Referência obrigatória.';
} else {
    echo 'Referência: ' . htmlspecialchars($ref, ENT_QUOTES, 'UTF-8');
}
?>`,['$_POST é um array associativo de dados recebidos por POST. ?? evita aviso quando a chave não existe.','is_string impede chamar trim num array enviado inesperadamente. O operador ternário escolhe um de dois valores.','=== compara tipo e valor. Texto vazio é inválido.','O operador . concatena textos. htmlspecialchars codifica caracteres especiais no contexto de texto HTML.','O fragmento deve ser executado por PHP num servidor; não diretamente nesta app.'],['referencia = " FT'+(100+day)+' " → Referência: FT'+(100+day),'referencia = "   " → Referência obrigatória.'],['Confiar apenas no required do HTML.','Mostrar texto enviado pelo utilizador como HTML sem codificação.'],'Valida comprimento máximo e formato segundo uma regra fictícia.');
if(level===1)return pack('Somar valores de registos','Recebe um array de registos e soma os valores com estado pendente.', 'Usa foreach e verifica o estado antes de acumular.',`<?php
$registos = [
    ['tipo' => '${name}', 'valor' => ${a}, 'pendente' => true],
    ['tipo' => 'Revisão', 'valor' => ${b}, 'pendente' => false],
    ['tipo' => 'Arquivo', 'valor' => ${c}, 'pendente' => true]
];
$total = 0;
foreach ($registos as $r) {
    if ($r['pendente'] === true) {
        $total += $r['valor'];
    }
}
echo $total;
?>`,['Os arrays associativos usam pares chave => valor. O array externo contém os registos.','foreach percorre os elementos e coloca o elemento atual em $r.','A condição compara o estado booleano com true.','+= soma o valor ao acumulador; a variável deve começar em zero.','echo apresenta o total no corpo da resposta.'],['Resultado: '+(a+c),'Se nenhum estiver pendente, resultado 0.'],['Esquecer o $ nas variáveis.','Usar valores monetários reais sem tratar precisão decimal e validação.'],'Conta também quantos registos contribuíram para a soma.');
return pack('Consulta parametrizada (PDO)','Escreve um fragmento PHP que consulte tarefas de um estado recebido, usando um parâmetro em vez de concatenar SQL.', 'PDO prepare cria a consulta com marcador; execute envia o valor separado.',`<?php
// $pdo: ligação PDO já criada e autorizada.
$estado = 'pendente';
$stmt = $pdo->prepare(
    'SELECT id, titulo FROM tarefas WHERE estado = :estado'
);
$stmt->execute(['estado' => $estado]);
$linhas = $stmt->fetchAll(PDO::FETCH_ASSOC);
foreach ($linhas as $linha) {
    echo htmlspecialchars($linha['titulo'], ENT_QUOTES, 'UTF-8') . "<br>";
}
?>`,['Assume uma ligação PDO previamente configurada, não inclui credenciais nem acesso real.','prepare cria uma instrução SQL parametrizada; :estado é um marcador.','execute fornece os valores separadamente do SQL, reduzindo risco de injeção para este parâmetro.','fetchAll com FETCH_ASSOC devolve linhas como arrays associativos.','Codifica o título antes de o apresentar num documento HTML.'],['Com duas tarefas pendentes e uma concluída, são apresentados os dois títulos pendentes.','Se não houver correspondências, o ciclo não apresenta títulos.'],['Concatenar dados externos numa consulta SQL.','Confundir parâmetros de valores com nomes de colunas; identificadores exigem seleção controlada.'],'Acrescenta um segundo parâmetro para filtrar por responsável fictício.');
}
if(lang==='SQL'){
if(level===0)return pack('Filtrar tarefas','Tabela tarefas(id, titulo, prioridade, concluida). Seleciona tarefas pendentes com prioridade igual ou superior a '+a+', da maior para a menor prioridade.', 'SELECT define colunas, WHERE filtra e ORDER BY ordena.',`SELECT id, titulo, prioridade
FROM tarefas
WHERE concluida = 0
  AND prioridade >= ${a}
ORDER BY prioridade DESC, id ASC;`,['SELECT define os campos apresentados. FROM identifica a tabela.','WHERE restringe as linhas; assume-se 0 como estado pendente.','AND exige as duas condições; >= inclui o limite.','ORDER BY DESC ordena a prioridade do maior para o menor; id ASC desempata de forma estável.'],['Registos: ('+a+',0), ('+b+',1), ('+(a-1)+',0) → apenas o primeiro.'],['Esquecer WHERE devolve tarefas que não interessam.','NULL não é igual a 0; trata valores desconhecidos conscientemente.'],'Conta tarefas pendentes com COUNT(*).');
if(level===1)return pack('Agrupar documentos','Tabela documentos(id, fornecedor, valor, estado). Calcula a soma e a quantidade dos documentos pendentes de cada fornecedor cujo total seja pelo menos '+b+' euros.', 'GROUP BY agrega as linhas; HAVING filtra os grupos.',`SELECT fornecedor, COUNT(*) AS quantidade,
       SUM(valor) AS total
FROM documentos
WHERE estado = 'pendente'
GROUP BY fornecedor
HAVING SUM(valor) >= ${b}
ORDER BY total DESC;`,['WHERE elimina linhas antes do agrupamento.','GROUP BY agrupa pelo fornecedor. COUNT(*) conta linhas; SUM(valor) soma valores não nulos.','AS atribui nomes legíveis às colunas de saída.','HAVING filtra resultados agregados; não substitui WHERE.','ORDER BY usa o alias total para ordenar.'],['Fornecedor A com valores '+a+' e '+b+' pendentes → total '+(a+b)+', quantidade 2.','Fornecedor B só com '+(b-1)+' pendente → excluído.'],['Misturar colunas não agrupadas e agregadas.','Ignorar valores nulos ou moedas diferentes num total.'],'Acrescenta filtro de data para um mês fictício.');
return pack('Relacionar encomendas e documentos','Tabelas encomendas(id, referencia) e documentos(id, encomenda_id, valor). Mostra todas as encomendas, incluindo as que não têm documento associado.', 'LEFT JOIN mantém linhas da tabela esquerda, mesmo sem correspondência.',`SELECT e.referencia, COUNT(d.id) AS documentos,
       COALESCE(SUM(d.valor), 0) AS total
FROM encomendas AS e
LEFT JOIN documentos AS d ON d.encomenda_id = e.id
GROUP BY e.id, e.referencia
ORDER BY e.referencia;`,['Os aliases e e d distinguem colunas de tabelas diferentes.','LEFT JOIN encontra documentos pela chave estrangeira e preserva encomendas sem correspondência.','COUNT(d.id) ignora NULL, portanto resulta em 0 para encomendas sem documento.','SUM sem valores dá NULL; COALESCE substitui esse resultado por 0.','GROUP BY cria um resultado por encomenda, mesmo quando várias partilham a referência.'],['Encomenda E1 com dois documentos de '+a+' e '+b+' → 2 e '+(a+b)+'.','E2 sem documentos → 0 e 0.'],['Usar INNER JOIN elimina encomendas sem correspondência.','COUNT(*) contaria uma linha preservada sem documento.'],'Filtra apenas as encomendas sem documentos com HAVING COUNT(d.id) = 0.');
}
if(level===0)return pack('Página de '+name.toLowerCase(),'Cria uma página simples com título, lista de três tarefas e uma ligação interna para a secção de notas.', 'Usa elementos com significado: h1, ul, li, a e section.',`<!doctype html>
<html lang="pt-PT">
<head><meta charset="utf-8"><title>${name}</title></head>
<body>
  <h1>${name}</h1>
  <ul><li>Conferir</li><li>Registar</li><li>Arquivar</li></ul>
  <a href="#notas">Ir para notas</a>
  <section id="notas"><h2>Notas</h2><p>Documentos por verificar.</p></section>
</body>
</html>`,['DOCTYPE indica sintaxe HTML moderna; lang identifica o idioma para tecnologias de apoio.','head contém metadados; charset permite acentos e title identifica o separador.','h1 é o título principal. ul cria lista não ordenada e li define os itens.','href="#notas" aponta para um id no mesmo documento; deve ser único.','section agrupa conteúdo com um título h2.'],['O navegador apresenta três itens e a ligação leva à secção Notas.'],['Usar títulos apenas pelo tamanho visual, sem hierarquia.','Repetir o mesmo id.'],'Acrescenta uma segunda secção com uma lista ordenada.');
if(level===1)return pack('Formulário profissional','Cria um formulário com referência obrigatória e estado pendente ou concluído.', 'Associa label a id; name é a chave submetida.',`<form action="/registar" method="post">
  <label for="ref">Referência</label>
  <input id="ref" name="referencia" required>
  <label for="estado">Estado</label>
  <select id="estado" name="estado">
    <option value="pendente">Pendente</option>
    <option value="concluido">Concluído</option>
  </select>
  <button type="submit">Guardar</button>
</form>`,['form agrupa controlos, action é o destino ilustrativo e method indica envio POST.','for e id associam rótulo e controlo. name é a chave enviada.','required ativa validação básica do navegador.','select oferece escolhas; option value é o valor enviado, enquanto texto é a legenda.','button type submit inicia o envio; é preciso um servidor para guardar dados realmente.'],['Tenta submeter sem referência: o browser deve solicitar preenchimento.','Escolher Concluído envia estado=concluido.'],['Confundir id com name.','A validação no navegador não substitui a validação do servidor.'],'Acrescenta data e observações com labels.');
return pack('Tabela acessível para '+name.toLowerCase(),'Cria uma tabela com cabeçalho, duas linhas de processos e estado.', 'Usa caption, thead, tbody, th com scope e td.',`<table>
  <caption>Controlo de ${name.toLowerCase()}</caption>
  <thead>
    <tr><th scope="col">Referência</th><th scope="col">Estado</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">P${100+day}</th><td>Pendente</td></tr>
    <tr><th scope="row">P${101+day}</th><td>Concluído</td></tr>
  </tbody>
</table>`,['caption explica a finalidade da tabela.','thead delimita cabeçalhos; tbody contém os registos.','tr define linhas; th é célula de cabeçalho e scope col indica o seu alcance na coluna.','scope row indica que a referência identifica a linha; td contém dados.','Esta estrutura ajuda a navegação com leitores de ecrã e separa estrutura HTML de estilo CSS.'],['A tabela tem duas colunas e duas linhas de dados.'],['Usar tabelas para disposição da página, em vez de dados.','Omitir cabeçalhos e depender apenas da cor para representar estados.'],'Acrescenta uma coluna de prazo e mantém os cabeçalhos corretos.');
}
function officeCase(k){let n=weekdayNumber(k),d=dayIndex(k),m=stage(k),num=1000+d,ref='FT'+num,entity=['Metal Alfa','Papel Beta','Logística Delta','Serviços Gama','Oficina Epsilon'][n%5],r=random(d*91),q=2+Math.floor(r()*6),p=10+Math.floor(r()*15),date=k;const obj=(module,title,caseText,steps,solution,check,extension)=>({module,title,caseText,steps,solution,check,extension});
switch(n%9){
case 0:return obj('Arquivo físico','Classificar documentos','Recebeste '+ref+' de '+entity+' em '+date+', uma nota de crédito NC'+num+' ligada à mesma fatura e uma guia GR'+num+'. Define classificação, ordenação e referência de localização.', ['Identificar o tipo documental e entidade.','Confirmar referências, data e ligação entre documentos.','Consultar a regra interna de arquivo e a localização autorizada.','Registar o índice, validar a localização antes de arquivar.'], 'Exemplo: se a norma interna for fornecedor → ano → tipo, classifica por '+entity+' / 2027 / Faturas, Notas de crédito ou Guias. Regista no índice a referência cruzada de '+ref+' com NC'+num+' e GR'+num+'. Não destruas nem alteres originais. A organização escolhida depende da norma e do acesso autorizado.', ['Não misturar documentos pendentes e validados sem sinalização.','Confirmar que outra pessoa consegue encontrar o documento.','Proteger dados e documentos físicos.'],m>1?'Desenha um índice com pasta, separador, estado e referência.':'Escreve a etiqueta da pasta e o critério de ordenação.');
case 1:return obj('Arquivo digital','Uma estrutura que permite recuperar','Os ficheiros scan01.pdf, scan02.pdf e scan03.pdf correspondem a '+ref+', NC'+num+' e GR'+num+' de '+entity+'. Propõe nomes e locais de destino.', ['Identificar o conteúdo real e verificar páginas legíveis.','Seguir a convenção de nomes e a estrutura oficial.','Evitar nomes ambíguos; manter o original e controlar versões.','Guardar no local autorizado e testar pesquisa.'], 'Convenção ilustrativa: '+date+'_Fatura_'+entity.replaceAll(' ','')+'_'+ref+'.pdf; '+date+'_NotaCredito_'+entity.replaceAll(' ','')+'_NC'+num+'.pdf; '+date+'_Guia_'+entity.replaceAll(' ','')+'_GR'+num+'.pdf. A data usada deve ser a do documento conforme a convenção. Se o original já estiver identificado, não renomeies contra as regras internas. Verifica permissões e duplicações.', ['Não incluir dados pessoais desnecessários no nome.','Confirmar legibilidade e número de páginas.','Não guardar documentação em contas pessoais.'], 'Cria uma estrutura de pastas e uma regra para versões de trabalho.');
case 2:return obj('Faturação','Conferência antes de registar',entity+' enviou '+ref+' por '+q+' unidades a '+p+' € (sem IVA). A encomenda aprovada tem '+(q-1)+' unidades. Qual a diferença de base e como procedes?', ['Comparar referência, fornecedor e dados essenciais.','Conferir quantidades, preços, descontos e totais.','Verificar encomenda, receção e eventuais alterações autorizadas.','Sinalizar divergência e pedir validação antes de avançar.'], 'Base faturada: '+q+' × '+p+' = '+(q*p)+' €. Base encomendada: '+(q-1)+' × '+p+' = '+((q-1)*p)+' €. Diferença: '+p+' € antes de IVA. A diferença pode resultar de fornecimento adicional autorizado, erro ou documento desatualizado. Não alteres a fatura ou autorizes pagamento sem seguir o procedimento e obter esclarecimento.', ['Registar a discrepância no controlo interno.','Não concluir que há erro sem conferir a receção.','Manter referência do documento e estado em validação.'], 'Escreve um pedido de confirmação factual ao responsável.');
case 3:return obj('Gestão de tarefas','Prioridades e dependências','São 09h00. Tens '+q+' documentos para arquivar sem prazo imediato, um envio interno às 11h30, um processo bloqueado à espera de aprovação e '+p+' registos para conferir até ao fim do dia.', ['Listar ações, prazos e consequências.','Desbloquear cedo os processos dependentes de terceiros.','Reservar tempo antes do prazo do envio.','Dividir registos em blocos e deixar arquivo para horário adequado.'], 'Uma ordem possível: solicitar a aprovação que falta; preparar o envio antes das 11h30; conferir os registos em blocos, com pausa para revisão; arquivar o que estiver validado. Se o responsável indicar outra prioridade, ajusta e comunica o risco de prazo. A tarefa bloqueada continua no controlo com responsável e data de acompanhamento.', ['Distinguir executar de aguardar resposta.','Não esquecer tarefas sem prazo.','Registar o próximo passo de cada processo.'], 'Escreve as três prioridades na tua agenda e uma ação de acompanhamento.');
case 4:return obj('Email interno e fornecedores','Pedir esclarecimento com clareza','A documentação de '+entity+' refere '+ref+' mas falta a guia GR'+num+'. Redige um email profissional solicitando apenas o necessário.', ['Assunto com elemento identificável.','Contexto em uma frase e pedido concreto.','Indicar prazo apenas se houver necessidade real.','Rever destinatários e anexos autorizados.'], 'Assunto: Pedido de guia — '+ref+'\nBom dia,\nNa conferência da fatura '+ref+', verificámos que não dispomos da guia GR'+num+'. Podem, por favor, confirmar o envio e disponibilizar a documentação correspondente?\nObrigada pela colaboração.\nCumprimentos,\nVanessa\n\nA mensagem descreve a falta de evidência sem atribuir culpa. Adapta saudação, pronome e prazo às regras da empresa.', ['Não afirmar que a guia nunca foi enviada.','Verificar destinatário e anexos.','Guardar correspondência no sistema apropriado.'], 'Regista quando deverás acompanhar o pedido.');
case 5:return obj('Excel','Controlo de documentos','Na coluna A tens referências, em B fornecedor, em C estado e em D valor. Queres contar pendentes e somar os respetivos valores para as linhas 2 a '+(p+10)+'.', ['Organizar campos em colunas e usar estados consistentes.','Identificar critério e intervalo de critérios.','Aplicar funções com os mesmos limites de linhas.','Validar o resultado com filtro e soma manual de amostra.'], 'Em Excel em português de Portugal, usa =CONTAR.SE(C2:C'+(p+10)+';"Pendente") para contar e =SOMA.SE(C2:C'+(p+10)+';"Pendente";D2:D'+(p+10)+') para somar. Em inglês, COUNTIF e SUMIF. A coluna C é comparada com o critério; o intervalo D fornece os valores correspondentes. O separador depende das definições regionais. Confirma que os valores são numéricos.', ['Não usar intervalos de tamanhos diferentes.','Verificar espaços extra nos estados.','Não incluir valores de moedas diferentes no mesmo total sem regra.'],m>1?'Acrescenta um segundo critério de fornecedor usando SOMA.SE.S.':'Cria três linhas fictícias e verifica as fórmulas.');
case 6:return obj('Controlo de duplicações','Mesmo documento, dois registos?','No controlo aparecem '+ref+' de '+entity+', valor '+(q*p)+' €, e uma segunda linha com os mesmos dados. A segunda linha tem outro estado. Como investigas?', ['Parar e conferir o original, referência e fornecedor.','Comparar data, valor, estado e identificador do sistema.','Verificar se é duplicação, correção ou registo de processo diferente.','Encaminhar para responsável antes de corrigir ou eliminar.'], 'Não apagues nem repitas um pagamento. Marca ambos os registos como em verificação no controlo permitido, confirma os documentos de suporte e histórico do sistema, pede autorização para eventual correção e documenta o resultado. O mesmo valor sozinho não prova duplicação.', ['Verificar o estado financeiro em sistema autorizado.','Não ocultar ou apagar histórico sem autorização.','Confirmar uma única referência válida antes do passo seguinte.'], 'Cria uma checklist de conferência de duplicações.');
case 7:return obj('Gestão de processos','Uma lista de pendentes que funciona','Tens '+q+' processos em validação, '+capped(q+2)+' em arquivo e um processo sem responsável. Propõe um controlo para não perder prazos.', ['Definir um identificador por processo.','Criar colunas de estado, responsável, prazo e próxima ação.','Distinguir fechado, em execução e bloqueado.','Rever pendentes com frequência e encaminhar os sem responsável.'], 'Cria um controlo no sistema aprovado: referência, data de entrada, responsável, estado, prazo, última ação e próxima ação. Para o processo sem responsável, solicita atribuição; não assumes uma responsabilidade que não foi autorizada. Os arquivados só passam a concluídos quando cumprirem o critério de fecho definido.', ['Conferir estados consistentes.','Definir data para reavaliar bloqueios.','Limitar dados ao necessário.'], 'Desenha um pequeno relatório semanal com contagens por estado.');
default:return obj('Melhoria de procedimentos','Reduzir erros e retrabalho','Um processo de digitalização de '+q+' documentos por bloco tem nomes inconsistentes e falhas na verificação de páginas. Como melhorarias sem mudar a regra oficial por tua conta?', ['Mapear entrada, ações, decisões e saída.','Identificar onde ocorrem erros e porquê.','Propor uma checklist curta e convenção aprovada.','Experimentar com dados fictícios ou autorização e medir resultados.'], 'Propõe um procedimento: receber → identificar → digitalizar → verificar legibilidade e número de páginas → nomear conforme a norma → guardar → testar recuperação → atualizar o índice. Apresenta a proposta ao responsável e define indicadores como documentos localizados corretamente e ocorrências de retrabalho, sem sacrificar qualidade pela rapidez.', ['Não implementar alterações em produção sem autorização.','Priorizar rastreabilidade e segurança.','Comparar resultados antes e depois com critérios iguais.'], 'Escreve um procedimento com responsável, entradas, saída e critérios de validação.');
}}
function capped(n){return n}
const crochetLessons=[
['Pontos básicos','Faz uma corrente de 13 correntinhas. Na segunda corrente a partir da agulha, faz 12 pb. Vira com 1 corr (não conta como ponto) e repete até 6 carreiras. Conta 12 pb no final de cada carreira.','Treina tensão e bordas direitas.'],
['FLO e BLO','Faz 12 pb por 4 carreiras. Na 3.ª carreira apanha só a alça da frente (FLO), na 4.ª só a alça de trás (BLO). Observa as linhas que ficam livres.','Vista o V de cada ponto por cima: alça mais próxima de ti é FLO na posição de trabalho.'],
['Círculo mágico','Faz AM com 6 pb. V2: 6 aum (12). V3: (1 pb, 1 aum) × 6 (18). V4: (2 pb, 1 aum) × 6 (24). Trabalha em espiral, usa marcador no primeiro ponto.','Confirma a contagem: 6, 12, 18, 24.'],
['Diminuições invisíveis','Faz uma base de 24 pb. V seguinte: (2 pb, 1 dim) × 6 (18). Depois (1 pb, 1 dim) × 6 (12). Para diminuir, apanha as alças da frente dos dois pontos seguintes e termina um pb.','Uma diminuição transforma dois pontos em um.'],
['Mudança de cor','Faz uma amostra de 12 pb por carreira. Antes do último passo do último pb, usa a nova cor para fechar o ponto. Trabalha duas carreiras com cada cor.','Evita apertar excessivamente as pontas do fio.'],
['Costuras e acabamento','Faz duas pequenas amostras de 8 pb por 4 carreiras e une uma margem com agulha de lã. Esconde pontas em sentidos diferentes.','A união deve ficar segura, sem repuxar.'],
['Oval de amigurumi','Faz 5 corr. A partir da segunda, faz 3 pb, 3 pb na última corr, 2 pb do outro lado e 2 pb na corr inicial (10). Marca o primeiro ponto.','O aumento nas extremidades cria a forma oval.'],
['Bordado de olhos','Faz uma amostra de 10 pb por 6 carreiras e borda dois olhos com fio fino. Marca primeiro a posição com alfinetes; retira-os após finalizar.','Conta os pontos entre olhos antes de fixar o bordado.'],
['Textura em ponto baixo','Trabalha uma amostra de 12 pb alternando carreiras normais e BLO. Compara o aspeto e a elasticidade.','Regista a combinação de fio e agulha.'],
['Esfera pequena','AM 6 pb; V2 6 aum (12); V3 (1 pb, 1 aum) × 6 (18); V4–6 18 pb; V7 (1 pb, 1 dim) × 6 (12); enche moderadamente; V8 6 dim (6). Fecha.','Confirma cada contagem e adapta tensão e agulha ao fio.'],
['Argola para porta-chaves','Com uma peça de amostra, usa fio resistente para criar uma pequena laçada, passa-a pela estrutura e reforça a fixação em vários pontos. Faz teste suave de resistência.','Não depender de uma única alça de fio felpudo; não usar em brinquedos para bebés sem avaliação adequada.'],
['Projeto original','Desenha um pequeno objeto original usando uma esfera, um oval e um detalhe bordado. Define materiais, contagens e ordem de montagem antes de começar.','Faz uma amostra primeiro e ajusta ao fio Velvet ou algodão.']
];
const freeDayProjects=[
 ['Marcador de livro','Fio de algodão ou outro fio à escolha, agulha indicada para o fio, tesoura, marcador e agulha de lã.','1. Faz 9 corr.\n2. A partir da segunda corr, faz 8 pb.\n3. Faz 1 corr para virar (não conta como ponto), vira e trabalha 8 pb.\n4. Repete até teres 12 carreiras, ou o comprimento que pretenderes. Mantém 8 pb em cada carreira.\n5. Remata e esconde as pontas quando terminares.','Hoje podes fazer apenas as primeiras carreiras, contar 8 pb em cada uma e marcar a retoma.'],
 ['Base redonda','Fio de algodão, agulha compatível e marcador de pontos.','1. AM com 6 pb.\n2. V2: 6 aum (12).\n3. V3: (1 pb, 1 aum) × 6 (18).\n4. V4: (2 pb, 1 aum) × 6 (24).\n5. V5: (3 pb, 1 aum) × 6 (30).\n6. Se precisares de uma base maior, V6: (4 pb, 1 aum) × 6 (36). Remata sem repuxar.','Mantém a base plana e verifica a contagem no final de cada volta.'],
 ['Mini esfera decorativa','Fio à escolha, agulha, marcador, enchimento e agulha de lã.','1. AM com 6 pb.\n2. V2: 6 aum (12).\n3. V3: (1 pb, 1 aum) × 6 (18).\n4. V4–6: 18 pb em cada volta.\n5. V7: (1 pb, 1 dim) × 6 (12). Enche moderadamente.\n6. V8: 6 dim (6). Remata deixando fio para fechar a abertura; passa pela alça da frente dos 6 pontos e fecha.','Faz uma ou duas voltas e confirma a contagem. Pode ficar para continuar noutro dia.'],
 ['Bolsa pequena','Fio e agulha compatíveis, tesoura e agulha de lã.','1. Faz 13 corr.\n2. Faz 12 pb a partir da segunda corr.\n3. Vira com 1 corr que não conta como ponto e mantém 12 pb até teres 18 carreiras.\n4. Dobra o retângulo ao meio. Com agulha de lã, une as duas laterais, deixando a abertura de cima livre.\n5. Esconde as pontas.','Trabalha uma carreira de cada vez; a montagem pode ficar para outro dia.'],
 ['Amostra de textura','Fio, agulha e marcador.','1. Faz 13 corr e, a partir da segunda, 12 pb.\n2. Vira com 1 corr e faz 12 pb.\n3. Na carreira seguinte, apanha apenas a alça de trás (BLO) de cada ponto.\n4. Na próxima, usa as duas alças normalmente.\n5. Alterna BLO e pontos normais até teres 8 carreiras. Remata.','Compara a textura e mantém 12 pb em todas as carreiras.'],
 ['Mini etiqueta oval','Fio de algodão, agulha, marcador e tesoura.','1. Faz 6 corr.\n2. A partir da segunda, faz 4 pb.\n3. Na última corr, faz 3 pb para contornar a ponta.\n4. Pelo lado oposto da corrente, faz 3 pb, depois 2 pb na corr de início da volta (12 pb ao todo).\n5. Une ao primeiro pb com ponto baixíssimo e remata. Se quiseres, borda uma inicial.','Identifica as duas extremidades e conta todos os 12 pb.']
];
function crochet(k){
 let n=dayIndex(k),week=Math.floor((n+weekDay(START)-1)/7),m=stage(k),day=weekDay(k),sat=day===6,idx=Math.min(11,Math.floor(m*2)+(week%2)),v=crochetLessons[idx];
 const opt={timer:20,timerId:'focus',sharedAnswer:'crochet',prompt:'A minha peça, etapa realizada e pequena conquista'};
 const shared='\n\nSessão de hoje: pratica apenas uma etapa durante o bloco partilhado de concentração. Podes continuar a tua peça atual em alternativa. Marca onde ficaste e faz pausas conforme precisares.';
 if(day!==0&&day!==6||holidayName(k)){
  let p=freeDayProjects[m];return ['Projeto: '+p[0],'Material: '+p[1]+'\n\nPasso a passo\n'+p[2]+'\n\nObjetivo: '+p[3]+'\nLegenda: corr = corrente; pb = ponto baixo; AM = anel mágico; aum = 2 pb no mesmo ponto; dim = unir 2 pontos num; BLO = alça de trás.'+shared,opt];
 }
 if(sat)return['Técnica: '+v[0],'Material: fio à escolha, agulha compatível, marcador, tesoura e agulha de lã.\n\nPasso a passo\n'+v[1]+'\n\nO que observar: '+v[2]+shared,opt];
 return['Projeto de domingo — '+v[0],'Material: fio à escolha, agulha compatível e marcador.\n\n1. Retoma a técnica do sábado numa peça ou amostra tua.\n2. '+v[1]+'\n3. Escolhe uma variação de cor ou tamanho adequada à tua experiência. '+v[2]+'\n4. Regista onde ficaste; podes continuar no próximo dia livre.'+shared,opt];
}

// Sugestões originais da agenda, uma por cada dia do percurso.
const agendaQuotes=[
  "Não precisas de te tornar outra pessoa para merecer a vida que desejas.",
  "A lealdade também se mede na forma como te proteges.",
  "O teu valor não se altera quando mudam as opiniões à tua volta.",
  "Um dia produtivo é bom; um dia tranquilo também tem valor.",
  "Há coragem em fazer uma escolha sem pedir que alguém a valide.",
  "Não é preciso saber tudo para começar a aprender.",
  "Uma pausa feita com intenção também pode ser progresso.",
  "A tua história não se reduz às vezes em que duvidaste de ti.",
  "A presença de outras pessoas é companhia, não uma medida do teu valor.",
  "O que ainda não sabes pode ser o início de uma descoberta.",
  "Nem todas as respostas merecem o teu tempo.",
  "Uma pequena vitória merece ser lembrada, mesmo que ninguém a tenha visto.",
  "Podes escutar uma crítica sem a transformar numa sentença.",
  "Terminar uma tarefa pequena é uma maneira de recuperar confiança.",
  "Não confundas ser compreensiva com ter de aceitar tudo.",
  "Quando mudas de ideias, não apagas o que aprendeste.",
  "É possível gostar da própria companhia e continuar a desejar a dos outros.",
  "O descanso não precisa de ser conquistado através do cansaço.",
  "Uma agenda deve dar espaço à vida, não ocupar a vida inteira.",
  "O que escreves sobre ti merece a mesma gentileza que ofereces aos teus.",
  "Um erro é informação para a próxima tentativa, não o teu nome.",
  "Há dias em que o melhor plano é simplificar.",
  "A confiança cresce quando reconheces aquilo que já consegues fazer.",
  "Uma opinião diferente não é uma rejeição da tua pessoa.",
  "Podes sentir saudades e, ainda assim, cuidar de ti no presente.",
  "Não precisas de esperar pela segurança perfeita para experimentar.",
  "As pequenas escolhas de hoje também contam como futuro.",
  "Não te compares com uma versão imaginária da vida dos outros.",
  "Quem te conhece por inteiro não se resume a uma única impressão.",
  "O teu esforço merece ser visto por ti, antes de ser visto por alguém.",
  "O primeiro mês não tem de provar nada; basta teres começado.",
  "Aprender é dar uma oportunidade à curiosidade.",
  "Uma pergunta bem feita pode ser mais útil do que uma resposta apressada.",
  "A atenção não se mede pelo número de coisas que tentas fazer ao mesmo tempo.",
  "O que explicas pelas tuas próprias palavras ganha um lugar na tua memória.",
  "Não precisas de ter a razão para teres direito a uma opinião.",
  "É possível corrigir uma decisão sem condenar quem a tomou.",
  "A dúvida pode ser uma ferramenta, não um obstáculo.",
  "O tempo que investes a compreender poupa confusão mais tarde.",
  "Aprende a separar o que sabes daquilo que apenas supões.",
  "Não há vergonha em voltar à primeira página.",
  "Uma pergunta simples pode abrir uma porta discreta.",
  "A compreensão começa quando deixas espaço para não saber.",
  "Experimentar com atenção vale mais do que repetir por obrigação.",
  "Um novo hábito cresce melhor quando cabe no teu dia.",
  "O teu ritmo de aprendizagem não precisa de imitar o de ninguém.",
  "A curiosidade transforma uma rotina num lugar de descoberta.",
  "Quando lês devagar, também estás a avançar.",
  "Cada palavra nova acrescenta uma possibilidade de expressão.",
  "Uma tarefa difícil pode tornar-se várias tarefas possíveis.",
  "A memória beneficia de voltarmos ao que importa, não de evitarmos esquecer.",
  "O silêncio entre duas atividades dá-te espaço para escolher a próxima.",
  "Nem tudo o que parece urgente merece ser feito primeiro.",
  "Quando não entendes, pergunta; quando entendes, explica.",
  "A persistência inclui mudar de método quando o anterior não funciona.",
  "Guardas melhor uma ideia quando encontras um lugar para ela na tua vida.",
  "O conhecimento não serve apenas para responder; serve também para questionar.",
  "Uma pergunta esquecida pode ser recuperada amanhã.",
  "Aquilo que aprendeste este mês já faz parte do teu percurso.",
  "O cuidado próprio começa nas decisões que ninguém aplaude.",
  "Podes recusar uma obrigação sem recusar o valor de quem a propôs.",
  "Ser amável não exige ignorar as tuas necessidades.",
  "Uma fronteira clara pode evitar muitos ressentimentos silenciosos.",
  "O teu tempo merece a mesma consideração que o tempo dos outros.",
  "Nem todas as conversas precisam de uma resposta imediata.",
  "Às vezes, a melhor escolha é não transformar uma dúvida numa certeza.",
  "Ser honesta contigo não implica ser cruel contigo.",
  "É legítimo pedir ajuda e continuar a ser independente.",
  "O que sentes é real; a interpretação do que sentes pode mudar.",
  "Podes respeitar alguém sem concordar com todas as suas decisões.",
  "Uma decisão difícil continua a poder ser a decisão mais cuidadosa.",
  "Não precisas de preencher todos os silêncios.",
  "Um não dito com respeito pode guardar espaço para um sim sincero.",
  "As relações saudáveis deixam espaço para a tua individualidade.",
  "A tua opinião tem valor mesmo quando não convence a outra pessoa.",
  "Não assumas responsabilidades que ninguém te pediu para assumir.",
  "Podes mudar de direção sem negar que o caminho anterior importou.",
  "O teu valor não depende da rapidez de uma resposta.",
  "Se precisas de clareza, podes pedi-la sem pedir desculpa por existir.",
  "O carinho por outra pessoa não precisa de competir com o carinho por ti.",
  "Não confundas paciência com a obrigação de esperar indefinidamente.",
  "Falar do que precisas pode ser um ato de cuidado.",
  "Uma emoção não precisa de decidir sozinha o que fazes a seguir.",
  "O silêncio de alguém não te dá todas as respostas.",
  "O respeito por ti inclui poderes descansar de tentar compreender tudo.",
  "Uma escolha feita para ti não é necessariamente uma escolha contra alguém.",
  "Podes reconhecer uma perda sem perder o respeito pelo que foste.",
  "O teu bem-estar não é um projeto secundário.",
  "Há liberdade em aceitar que nem tudo está ao teu alcance.",
  "A tua companhia merece um lugar nos teus planos.",
  "A organização começa por saber o que realmente precisa de atenção.",
  "Uma lista pequena e realista pode ser mais útil do que uma lista perfeita.",
  "Um documento encontrado a tempo é uma pequena vitória profissional.",
  "Concluir bem uma tarefa vale mais do que começar muitas com pressa.",
  "A atenção ao detalhe também se aprende com procedimentos simples.",
  "Verificar não significa desconfiar de ti; significa cuidar do resultado.",
  "A ordem exterior pode ajudar a criar espaço para pensar.",
  "Uma tarefa pendente não é uma característica da tua personalidade.",
  "Dividir um trabalho grande é uma forma de o tornar acessível.",
  "Saber quando pedir esclarecimentos é uma competência profissional.",
  "Uma rotina bem escolhida liberta atenção para o inesperado.",
  "A responsabilidade inclui perceber quando precisas de apoio.",
  "Escreve o que tens de fazer para não depender de te lembrares sempre.",
  "Planeia com margem para a vida real.",
  "Um prazo claro ajuda a transformar intenções em ações.",
  "Os teus conhecimentos aumentam quando os aplicas e revês.",
  "Não é preciso dominar uma ferramenta para a começares a explorar.",
  "Uma pequena melhoria num processo pode poupar muitas pequenas preocupações.",
  "Uma prioridade serve para escolher, não para acrescentar pressão.",
  "A organização não é rigidez; é saber onde podes adaptar.",
  "É possível trabalhar com rigor e tratar-te com gentileza.",
  "O que cabe na agenda não tem de caber todo no mesmo dia.",
  "O progresso profissional inclui reconhecer aquilo que já fazes bem.",
  "Organizar também é decidir o que não precisa de ser guardado.",
  "Uma tarefa bem documentada facilita o próximo passo.",
  "Quando terminas uma etapa, reconhece-a antes de começares outra.",
  "O teu trabalho merece cuidado, mas tu também mereces descanso.",
  "Um plano pode mudar sem ter sido um mau plano.",
  "Ser competente não significa nunca ter dúvidas.",
  "Aprender a trabalhar melhor também é aprender a preservar energia.",
  "Criar é dar forma a algo que antes só existia como possibilidade.",
  "Um ponto de cada vez também constrói uma peça inteira.",
  "As tuas mãos não precisam de pressa para criar algo bonito.",
  "Um projeto imperfeito pode ser uma recordação preciosa.",
  "A criatividade não pede autorização à produtividade.",
  "Recomeçar uma carreira de croché também faz parte de aprender.",
  "Há beleza nas pequenas diferenças que tornam uma peça tua.",
  "Um passatempo pode existir apenas porque te faz bem.",
  "Não transformes tudo aquilo de que gostas numa obrigação.",
  "O tempo dedicado ao prazer não precisa de uma justificação.",
  "Uma ideia incompleta merece espaço para crescer.",
  "Aquilo que crias pode surpreender-te mesmo quando planeaste cada detalhe.",
  "Uma cor escolhida por gosto é uma pequena decisão sobre a tua vida.",
  "Podes aprender uma técnica sem ter de fazer logo uma peça inteira.",
  "O resultado de uma tentativa contém informação para a próxima.",
  "A inspiração encontra-te mais facilmente quando lhe reservas um pouco de tempo.",
  "Uma escolha criativa é uma oportunidade de confiares no teu próprio gosto.",
  "Tudo o que fazes à mão guarda algo da tua atenção.",
  "Não precisas de mostrar uma criação para ela ter significado.",
  "O prazer de experimentar também conta como resultado.",
  "Às vezes, o melhor projeto é aquele que te apetece retomar amanhã.",
  "A leitura pode ser um lugar onde descansas e descobres ao mesmo tempo.",
  "Há histórias que continuam a acompanhar-nos muito depois da última página.",
  "Uma frase guardada pode tornar-se uma boa companhia noutro dia.",
  "Não há uma maneira única de interpretar aquilo que lês.",
  "Um resumo feito por ti é mais útil do que copiar uma opinião alheia.",
  "Guardar uma ideia é também escolher dar-lhe atenção.",
  "A criação dá-te espaço para experimentar sem teres de saber o fim.",
  "O teu olhar para uma história é tão particular como o teu gosto por uma cor.",
  "A vida merece projetos que não tenham de ser úteis a ninguém.",
  "A alegria pequena também merece uma página na agenda.",
  "Olhar para trás pode ajudar-te a perceber caminhos que não notaste.",
  "Uma mudança discreta pode ser mais duradoura do que uma decisão impulsiva.",
  "Não apagues os dias difíceis da história do teu progresso.",
  "Uma meta cumprida não precisa de ser substituída imediatamente por outra.",
  "O que hoje parece habitual talvez tenha sido um desafio no início.",
  "Podes reconhecer que mudaste sem rejeitar a pessoa que eras.",
  "As boas escolhas repetidas constroem confiança de forma silenciosa.",
  "Uma dificuldade antiga pode ter agora uma resposta diferente.",
  "O teu percurso não precisa de fazer sentido a toda a gente.",
  "Uma qualidade que descobriste já existia antes de a nomeares.",
  "A mudança também pode ser aprender a parar a tempo.",
  "Comparar registos é uma oportunidade de compreender, não de julgar.",
  "O que deixaste por fazer não apaga o que conseguiste.",
  "As metas pessoais podem ser ajustadas à pessoa que estás a descobrir.",
  "Há progresso em reconhecer uma necessidade que antes ignoravas.",
  "O que aprendeste sobre ti merece ser usado nas próximas decisões.",
  "A confiança pode manifestar-se numa conversa tranquila ou numa escolha simples.",
  "Sentir-te melhor contigo não exige sentires-te bem todos os dias.",
  "Um hábito que retomaste vale tanto como uma sequência sem falhas.",
  "A tua agenda pode recordar-te das coisas que fizeste por ti.",
  "A coragem não desaparece só porque voltaste a sentir insegurança.",
  "A autonomia inclui aceitar companhia quando a desejas.",
  "Não precisas de ter uma resposta final sobre quem és.",
  "Há espaço para ambição e serenidade na mesma vida.",
  "A forma como te descreves pode tornar-se mais justa com o tempo.",
  "Aquilo que escolheste preservar também faz parte da evolução.",
  "O caminho continua depois de uma avaliação.",
  "Podes celebrar o que mudou e acolher o que ainda estás a aprender.",
  "O orgulho no teu percurso não depende de ser perfeito.",
  "Que o fim destes seis meses seja um convite a continuares a cuidar de ti."
];
// Excerto literal de cada capítulo do romance original, por ordem.
const bookAgendaPassages=[
  "As janelas amarelas continuavam iguais. O resto parecia mais pequeno.",
  "Não tentes preencher os espaços vazios com suposições.",
  "Não toquei na caneca. Fotografei-a primeiro, o que me pareceu uma precaução ridícula, e procurei Leonor pela casa.",
  "A pressa, a posição da mão e até uma caneta diferente podem alterar uma assinatura.",
  "Não é necessário decidir já",
  "No fim do dia, chovia com força.",
  "Os rascunhos estavam num dossiê com a inscrição «Material pedagógico».",
  "Fiquei com a frase presa na cabeça.",
  "Não quis aceitar o que isso significava.",
  "Ela sentou-se sem me pedir que lhe explicasse.",
  "Na coluna da esquerda escrevi aquilo de que me lembrava. Na coluna da direita, aquilo que conseguia demonstrar.",
  "A última frase magoou-me mais do que eu queria admitir.",
  "Lembrei-me de ter medo dos silêncios.",
  "A primeira continha recibos, a segunda cartas e a terceira documentos referentes às filhas.",
  "Fiquei a olhar para a palavra escolhida.",
  "Nenhum desses elementos era uma prova isolada da minha intenção.",
  "Senti um impulso quase infantil de arranjar uma desculpa e voltar no dia seguinte.",
  "Leonor deixou-me sozinha com os auscultadores e o registo de consulta.",
  "Deve ter percebido que as perguntas podiam esperar.",
  "Depois percebi que era injusto exigir a alguém que permanecesse como eu a deixara.",
  "Não preciso que sofras aquilo que eu sofri. Preciso que pares de atribuir a minha história às tuas intenções.",
  "Essa explicação apareceu tão depressa que me assustei.",
  "Pela primeira vez, pareceu-me reconhecer a mesma vergonha que eu sentia.",
  "Desta vez, perguntei-lhe em vez de imaginar a resposta.",
  "Estava a tentar perceber o que eu pretendia fazer com ela no presente.",
  "Eu sempre encontrara um motivo para continuar a guardá-lo.",
  "Estás a relatar os documentos ou a construir uma personagem?",
  "Uma declaração de retificação não era um pedido de perdão. E um pedido de perdão não criava uma obrigação de o conceder.",
  "Era a primeira vez em muito tempo que não sentia necessidade de preencher aquele silêncio com uma explicação.",
  "Pela primeira vez, aquele espaço vazio não precisava de uma história.",
  "Fiquei com a caneta suspensa. Talvez aquela última frase fosse honesta."
];
