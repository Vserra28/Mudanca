"use strict";
// Original bilingual exercises. English models use UK English where relevant.
const englishUnits=[];
function englishUnit(level,topic,rule,vocab,rows){englishUnits.push({level,topic,rule,vocab:vocab.split('; '),days:rows.trim().split('\n').map(line=>line.split('|').map(x=>x.trim()))})}
englishUnit('A1 · Iniciação','Apresentações e saudações',
 'Em inglês, normalmente dizemos o sujeito (I, you, he, she, we, they). Usa am com I, is com he/she/it e are com you/we/they. My significa meu/minha e your significa teu/tua.',
 'hello — olá; name — nome; nice — agradável; morning — manhã; please — por favor',`
Hello, my name is Vanessa.|Olá, o meu nome é Vanessa.|Eu sou de Portugal.|I am from Portugal.|My name is introduz o nome; I am from indica origem.
Good morning. How are you?|Bom dia. Como estás?|Estou bem, obrigada.|I am fine, thank you.|How are you? usa are antes de you. Thank you serve tanto para obrigado como obrigada.
Nice to meet you.|É um prazer conhecer-te.|O meu nome é Ana.|My name is Ana.|Nice to meet you é uma expressão de apresentação; não a traduzas palavra a palavra.
I am happy to be here.|Estou contente por estar aqui.|Ela é a minha colega.|She is my colleague.|I am e she is usam formas diferentes de to be.
My friend is Portuguese.|A minha amiga é portuguesa.|Nós somos colegas.|We are colleagues.|Portuguese escreve-se com maiúscula; o adjetivo não varia em género.
Are you ready?|Estás pronta?|Ele está em casa.|He is at home.|Nas perguntas com to be, inverte sujeito e verbo. At home significa em casa.
See you tomorrow!|Vemo-nos amanhã!|Boa noite, até amanhã.|Good night, see you tomorrow.|Good night usa-se geralmente numa despedida; good evening é uma saudação ao anoitecer.
`);
englishUnit('A1 · Iniciação','Ser, estar e ter',
 'To be traduz ser ou estar conforme o contexto. Have indica posse. Em terceira pessoa singular, usa has. Para negar to be, acrescenta not: I am not, she is not, we are not.',
 'home — casa; tired — cansada; book — livro; dog — cão; ready — pronta',`
I have a book.|Tenho um livro.|Ela tem um cão.|She has a dog.|Have muda para has com she; a/an equivale a um/uma.
We are at home.|Estamos em casa.|Estou cansada.|I am tired.|At home não leva the; tired é adjetivo e não muda no feminino.
He is not ready.|Ele não está pronto.|Nós não estamos atrasadas.|We are not late.|A negação de be forma-se com not após o verbo.
This is my bag.|Esta é a minha mala.|Aquele é o meu livro.|That is my book.|This aponta para algo próximo; that aponta para algo mais distante.
She has a small office.|Ela tem um pequeno escritório.|Tenho uma agenda nova.|I have a new planner.|Os adjetivos vêm normalmente antes do substantivo: new planner.
They are very busy.|Estão muito ocupados.|O escritório está tranquilo.|The office is quiet.|Very intensifica busy. Em inglês, o sujeito não se omite.
Is this your pen?|Esta é a tua caneta?|Sim, é minha.|Yes, it is mine.|Your acompanha um nome; mine substitui my pen.
`);
englishUnit('A1 · Iniciação','Rotinas e presente simples',
 'O present simple descreve hábitos. Usa a forma base com I/you/we/they; com he/she/it, normalmente acrescenta -s. At indica uma hora; every day significa todos os dias.',
 'work — trabalhar; read — ler; start — começar; finish — terminar; usually — normalmente',`
I start work at half past eight.|Começo a trabalhar às oito e meia.|Leio um livro todos os dias.|I read a book every day.|Start work não precisa de artigo; half past eight significa 8h30.
She drinks coffee in the morning.|Ela bebe café de manhã.|Ele trabalha num escritório.|He works in an office.|Na terceira pessoa singular, drinks e works levam -s.
We finish work at five thirty.|Terminamos o trabalho às cinco e meia.|Chego a casa às seis.|I get home at six.|Get home não leva to. At introduz horas.
I usually eat lunch at home.|Normalmente almoço em casa.|Ela lê à noite.|She reads at night.|Usually vem antes do verbo principal; at night é à noite.
They organise files every Monday.|Organizam os ficheiros todas as segundas-feiras.|Nós arquivamos documentos.|We file documents.|File como verbo significa arquivar; files como nome significa ficheiros.
My dog sleeps in the afternoon.|O meu cão dorme à tarde.|Faço croché aos sábados.|I crochet on Saturdays.|On acompanha dias; in the afternoon indica período do dia.
I check my planner before work.|Consulto a agenda antes do trabalho.|Ela escreve no diário todos os dias.|She writes in her journal every day.|Before indica anterioridade; writes leva -s com she.
`);
englishUnit('A1 · Iniciação','Perguntas e respostas simples',
 'No presente simples, usa do com I/you/we/they e does com he/she/it. Depois de do ou does, o verbo fica na forma base. Para negar, usa do not/don’t ou does not/doesn’t.',
 'where — onde; when — quando; what — o quê; need — precisar; want — querer',`
Do you like reading?|Gostas de ler?|Gostas de croché?|Do you like crochet?|Do introduz perguntas sobre hábitos e gostos; like reading também pode ser like to read.
Where do you work?|Onde trabalhas?|Onde mora ela?|Where does she live?|Does já marca a terceira pessoa: live não leva -s.
I do not understand this word.|Não compreendo esta palavra.|Não sei a resposta.|I do not know the answer.|Do not + verbo base é a negação; know significa saber ou conhecer.
What does he need?|De que precisa ele?|O que queres?|What do you want?|What pode traduzir o quê ou que; need é precisar de, sem of.
When do we start?|Quando começamos?|A que horas terminas o trabalho?|What time do you finish work?|What time pergunta a hora exata; when pergunta quando.
She does not drink tea.|Ela não bebe chá.|Ele não trabalha ao domingo.|He does not work on Sundays.|Depois de does not, usa work, não works.
Do they have the documents?|Têm os documentos?|Sim, temos.|Yes, we do.|Em respostas curtas, repete o auxiliar (do) em vez do verbo completo.
`);
englishUnit('A1 · Iniciação','Objetos, lugares e quantidades',
 'There is introduz uma coisa singular; there are introduz várias. Usa a antes de som consonântico e an antes de som vocálico. Some é habitual em afirmativas; any em muitas perguntas e negativas.',
 'desk — secretária; folder — pasta; drawer — gaveta; shelf — prateleira; document — documento',`
There is a pen on the desk.|Há uma caneta na secretária.|Há um livro na mala.|There is a book in the bag.|There is introduz singular; on é em cima de e in é dentro de.
There are three folders on the shelf.|Há três pastas na prateleira.|Há duas cadeiras no escritório.|There are two chairs in the office.|There are acompanha plural; o plural de chair é chairs.
Is there a printer in the room?|Há uma impressora na sala?|Há uma janela no quarto?|Is there a window in the room?|Inverte is e there para perguntar.
I have an orange and a banana.|Tenho uma laranja e uma banana.|Preciso de uma agenda.|I need a planner.|An antecede o som vocálico de orange; a planner começa por som consonântico.
There are some papers in the drawer.|Há alguns papéis na gaveta.|Temos algumas canetas.|We have some pens.|Some expressa uma quantidade não especificada numa afirmação.
There are not any files here.|Não há ficheiros aqui.|Tens algum documento?|Do you have any documents?|Any é natural em negativos e perguntas.
The keys are next to the notebook.|As chaves estão ao lado do caderno.|A mala está debaixo da cadeira.|The bag is under the chair.|Next to significa ao lado de; under, por baixo de.
`);
englishUnit('A2 · Básico','Capacidades e pedidos',
 'Can exprime capacidade ou pedido; cannot/can’t exprime incapacidade. Depois de can, usa verbo base sem to. Could you é uma forma mais cortês de pedir algo, sem indicar necessariamente passado.',
 'help — ajudar; repeat — repetir; slowly — devagar; send — enviar; open — abrir',`
Can you help me, please?|Podes ajudar-me, por favor?|Consigo ler em inglês.|I can read in English.|Can não leva -s e o verbo seguinte não leva to.
I cannot find the file.|Não consigo encontrar o ficheiro.|Ela sabe usar o computador.|She can use the computer.|Cannot escreve-se numa só palavra; can use não muda com she.
Could you repeat that, please?|Poderias repetir isso, por favor?|Podes falar mais devagar?|Can you speak more slowly?|Could torna o pedido cortês; more slowly indica modo.
Can I open the window?|Posso abrir a janela?|Posso usar a tua caneta?|Can I use your pen?|Can I pede autorização; your indica posse.
Could you send me the invoice?|Poderias enviar-me a fatura?|Podes verificar esta pasta?|Can you check this folder?|Send me equivale a enviar-me; check depende do contexto.
I can finish this tomorrow.|Consigo acabar isto amanhã.|Não consigo abrir o anexo.|I cannot open the attachment.|Can não exige que acrescentes will para capacidade futura contextual.
May I ask a question?|Posso fazer uma pergunta?|Poderias fechar a porta?|Could you close the door?|May I é um pedido formal; ask a question é fazer uma pergunta.
`);
englishUnit('A2 · Básico','O que está a acontecer agora',
 'O present continuous usa am/is/are + verbo com -ing para ações em curso. Em inglês, não omitas o auxiliar. Para hábitos, usa present simple. Some verbos perdem o e final (write → writing).',
 'writing — a escrever; looking for — à procura de; waiting — à espera; making — a fazer; now — agora',`
I am reading a new chapter.|Estou a ler um capítulo novo.|Estou a escrever um e-mail.|I am writing an email.|Am + reading descreve o momento presente; write perde o e antes de -ing.
She is organising the archive.|Ela está a organizar o arquivo.|Ele está a imprimir documentos.|He is printing documents.|She is organising é uma ação em curso, não hábito.
We are waiting for the bus.|Estamos à espera do autocarro.|Estão a procurar as chaves.|They are looking for the keys.|Wait for e look for exigem for; look for significa procurar.
Are you working now?|Estás a trabalhar agora?|Ela está a estudar?|Is she studying?|Inverte o auxiliar e o sujeito na pergunta.
I am not using my phone.|Não estou a usar o telemóvel.|Não estamos a ler.|We are not reading.|Not entra entre be e o verbo em -ing.
They are making a list.|Estão a fazer uma lista.|Estou a aprender inglês.|I am learning English.|Make vira making; English leva maiúscula.
This week I am practising SQL.|Esta semana estou a praticar SQL.|Normalmente pratico à noite.|I usually practise at night.|Practise é o verbo em inglês britânico; a oposição é temporário versus hábito.
`);
englishUnit('A2 · Básico','Passado simples',
 'O past simple descreve ações terminadas. Verbos regulares acrescentam -ed (work → worked); irregulares têm forma própria (go → went, see → saw). Perguntas e negativas usam did + verbo base.',
 'yesterday — ontem; last week — na semana passada; went — fui/foi; found — encontrei/encontrou; sent — enviei/enviou',`
I worked from home yesterday.|Trabalhei em casa ontem.|Ela terminou a tarefa ontem.|She finished the task yesterday.|Worked/finished são regulares; yesterday localiza no passado.
We went to the library last week.|Fomos à biblioteca na semana passada.|Fui ao supermercado.|I went to the supermarket.|Went é o passado irregular de go.
He found the missing document.|Ele encontrou o documento em falta.|Encontrei as minhas chaves.|I found my keys.|Found é o passado de find, não uma forma com -ed.
Did you read the email?|Leste o e-mail?|Terminaste o exercício?|Did you finish the exercise?|Did já marca o passado, portanto finish fica na forma base.
I did not understand the message.|Não compreendi a mensagem.|Ela não recebeu a fatura.|She did not receive the invoice.|Did not + verbo base evita a dupla marcação do passado.
They sent the report on Friday.|Enviaram o relatório na sexta-feira.|Escrevi um resumo.|I wrote a summary.|Sent é send; wrote é write, ambos irregulares.
I was tired but I finished the chapter.|Estava cansada, mas terminei o capítulo.|Estávamos em casa no domingo.|We were at home on Sunday.|Was acompanha I/he/she/it; were acompanha you/we/they.
`);
englishUnit('A2 · Básico','Planos e futuro',
 'Be going to + verbo base exprime intenções ou previsões com sinais. Will + verbo base pode exprimir decisão espontânea, promessa ou previsão. Present continuous pode indicar um compromisso futuro acordado.',
 'tomorrow — amanhã; next week — na próxima semana; plan — plano; bring — trazer; meeting — reunião',`
I am going to read tonight.|Vou ler esta noite.|Vamos organizar o arquivo amanhã.|We are going to organise the archive tomorrow.|Going to segue be e o verbo principal fica na forma base.
She is going to visit her friend.|Ela vai visitar a amiga.|Vou fazer croché este fim de semana.|I am going to crochet this weekend.|This weekend não precisa de on.
I will help you with the report.|Vou ajudar-te com o relatório.|Vou enviar o e-mail agora.|I will send the email now.|Will é seguido do verbo base e pode exprimir uma decisão.
We are meeting at two tomorrow.|Vamos reunir-nos amanhã às duas.|Tenho uma consulta amanhã de manhã.|I have an appointment tomorrow morning.|O contínuo pode indicar compromisso; appointment traduz consulta ou marcação.
It is going to rain.|Vai chover.|Acho que vou chegar cedo.|I think I will arrive early.|Going to expressa previsão baseada em indícios; will pode usar-se para opinião.
Will you be here on Monday?|Estarás aqui na segunda-feira?|Vais trazer o documento?|Will you bring the document?|Will vem antes do sujeito nas perguntas.
I am not going to work on Sunday.|Não vou trabalhar no domingo.|Não me vou esquecer da agenda.|I will not forget my planner.|Not segue o auxiliar: am not going to ou will not.
`);
englishUnit('A2 · Básico','Comparações e preferências',
 'Para muitos adjetivos curtos, usa -er + than; com adjetivos longos, more + adjetivo + than. Superlativos usam the + -est ou the most. Good → better → best.',
 'easier — mais fácil; cheaper — mais barato; better — melhor; quiet — tranquilo; prefer — preferir',`
This exercise is easier than the last one.|Este exercício é mais fácil do que o anterior.|Este livro é mais interessante.|This book is more interesting.|Easy muda para easier; interesting usa more, sem -er.
My new desk is bigger than the old one.|A minha secretária nova é maior do que a antiga.|A pasta azul é mais pequena.|The blue folder is smaller.|Big duplica g em bigger; small → smaller.
This route is shorter.|Este percurso é mais curto.|Aquela solução é melhor.|That solution is better.|Better é o comparativo irregular de good.
It is the most useful tool.|É a ferramenta mais útil.|É o dia mais quente da semana.|It is the hottest day of the week.|The most marca superlativo longo; hot duplica t.
I prefer reading to watching television.|Prefiro ler a ver televisão.|Prefiro chá a café.|I prefer tea to coffee.|Prefer X to Y, não prefer X than Y.
The library is quieter than the office.|A biblioteca é mais silenciosa do que o escritório.|Esta receita é mais simples do que a outra.|This pattern is simpler than the other one.|Quiet e simple admitem quieter e simpler; pattern no contexto é receita/modelo.
This is as clear as your explanation.|Isto é tão claro como a tua explicação.|O meu projeto é tão pequeno como o teu.|My project is as small as yours.|As + adjetivo + as exprime igualdade; yours substitui your project.
`);
englishUnit('B1 · Intermédio','Quantidades e determinantes',
 'Much usa-se com incontáveis; many, com contáveis no plural. A few significa alguns; a little, um pouco. Enough indica suficiência; too much/many, excesso. Information e advice são geralmente incontáveis em inglês.',
 'information — informação; advice — conselho(s); enough — suficiente; several — vários; a few — alguns',`
There are too many files in this folder.|Há demasiados ficheiros nesta pasta.|Temos demasiada informação.|We have too much information.|Files são contáveis; information não leva -s e combina com much.
I need a little more time.|Preciso de um pouco mais de tempo.|Tenho algumas perguntas.|I have a few questions.|Time é incontável; questions são contáveis.
We have enough paper for the printer.|Temos papel suficiente para a impressora.|Não há cadeiras suficientes.|There are not enough chairs.|Enough vem antes do nome, tanto singular incontável como plural.
Could you give me some advice?|Poderias dar-me alguns conselhos?|Preciso de um conselho.|I need a piece of advice.|Advice não é normalmente contável: a piece of advice equivale a um conselho.
Few people knew about the change.|Poucas pessoas sabiam da alteração.|Temos algumas opções.|We have a few options.|Few enfatiza escassez; a few apresenta uma quantidade positiva.
There is hardly any space left.|Quase não resta espaço.|Há muito trabalho por fazer.|There is a lot of work to do.|Hardly any significa quase nada; work como nome geral é incontável.
I bought several balls of yarn.|Comprei vários novelos de fio.|Tenho fio suficiente para a peça.|I have enough yarn for the piece.|A ball of yarn é um novelo; yarn pode funcionar como incontável.
`);
englishUnit('B1 · Intermédio','Present perfect e experiências',
 'O present perfect usa have/has + particípio passado. Liga o passado ao presente, sem fixar um momento passado terminado. Usa since com ponto de início, for com duração. Quando indicas yesterday ou last week, usa normalmente past simple.',
 'already — já; yet — ainda/já (pergunta); ever — alguma vez; never — nunca; since — desde',`
I have finished the first chapter.|Já terminei o primeiro capítulo.|Ela já enviou o relatório.|She has already sent the report.|Have/has + particípio: finished e sent; already reforça a conclusão.
Have you ever used this software?|Já utilizaste este programa alguma vez?|Já visitaste Londres?|Have you ever visited London?|Ever em perguntas refere-se a qualquer momento até agora.
I have not received the invoice yet.|Ainda não recebi a fatura.|Ainda não terminámos.|We have not finished yet.|Yet em negativas costuma ficar no final.
She has worked here since January.|Ela trabalha aqui desde janeiro.|Moro aqui há dois anos.|I have lived here for two years.|Since introduz ponto temporal; for introduz duração.
We have never tried that technique.|Nunca experimentámos essa técnica.|Nunca li esse livro.|I have never read that book.|Never elimina a necessidade de not; read é particípio com a mesma grafia.
I wrote the email yesterday.|Escrevi o e-mail ontem.|Já escrevi o e-mail.|I have already written the email.|Yesterday exige past simple; written é o particípio de write.
How long have you had this planner?|Há quanto tempo tens esta agenda?|Tenho-a desde dezembro.|I have had it since December.|How long pergunta duração; had é particípio de have.
`);
englishUnit('B1 · Intermédio','Conectores e explicação de ideias',
 'Because introduz razão, so consequência, although contraste. However liga ideias em frases distintas ou com pontuação adequada. Despite é seguido de nome ou forma -ing, não de uma oração completa sem the fact that.',
 'because — porque; therefore — portanto; although — embora; however — contudo; despite — apesar de',`
I checked the total because the amount seemed wrong.|Verifiquei o total porque o valor parecia incorreto.|Estava cansada, por isso fiz uma pausa.|I was tired, so I took a break.|Because explica a causa; so indica consequência.
Although it was raining, I went for a walk.|Embora estivesse a chover, fui dar uma caminhada.|Embora estivesse ocupada, terminei o relatório.|Although I was busy, I finished the report.|Although introduz uma oração completa com sujeito e verbo.
The task was difficult. However, I finished it.|A tarefa era difícil. Contudo, terminei-a.|Perdi o ficheiro, mas encontrei uma cópia.|I lost the file, but I found a copy.|However pode abrir nova frase com vírgula; but liga orações.
Despite the delay, we met the deadline.|Apesar do atraso, cumprimos o prazo.|Apesar de estar cansada, li o capítulo.|Despite being tired, I read the chapter.|After despite usa nome ou -ing; meet a deadline é cumprir um prazo.
The file was incomplete, so I requested a new copy.|O ficheiro estava incompleto, por isso pedi uma nova cópia.|Como estava frio, fiquei em casa.|Because it was cold, I stayed at home.|So apresenta resultado; because apresenta motivo.
I enjoy crochet as well as reading.|Gosto tanto de croché como de leitura.|Além de ler, pratiquei inglês.|As well as reading, I practised English.|As well as acrescenta outra atividade; usa -ing depois.
The instructions were unclear; therefore, I asked for help.|As instruções não eram claras; portanto, pedi ajuda.|O documento estava correto, contudo faltava a assinatura.|The document was correct; however, the signature was missing.|Therefore e however não substituem a pontuação entre orações independentes.
`);
englishUnit('B1 · Intermédio','Conselhos, regras e obrigações',
 'Must e have to exprimem obrigação; must not exprime proibição. Don’t have to significa não ser necessário, não proibição. Should exprime conselho e é seguido de verbo base.',
 'must — ter de; should — dever; deadline — prazo; allowed — permitido; necessary — necessário',`
We must check the supplier’s details.|Temos de verificar os dados do fornecedor.|Deves guardar uma cópia.|You should keep a copy.|Must indica obrigação; should apresenta uma recomendação.
You must not disclose confidential information.|Não podes divulgar informação confidencial.|Não tens de imprimir o documento.|You do not have to print the document.|Must not proíbe; do not have to elimina obrigação.
I have to finish the report by Friday.|Tenho de terminar o relatório até sexta-feira.|Ela tem de verificar o arquivo.|She has to check the archive.|Have to muda para has to com she; by indica prazo limite.
You should take a short break.|Deverias fazer uma pequena pausa.|Devíamos confirmar a data.|We should confirm the date.|Should é invariável e seguido de verbo base.
Do we have to attend the meeting?|Temos de participar na reunião?|É necessário enviar os anexos?|Do we need to send the attachments?|Have to usa do em perguntas no presente; need to exprime necessidade.
You are allowed to edit this file.|Tens autorização para editar este ficheiro.|Não somos autorizados a alterar os originais.|We are not allowed to alter the originals.|Be allowed to indica permissão; não confundir com capacidade.
I ought to check my notes before replying.|Devia consultar os apontamentos antes de responder.|Deves ler cuidadosamente as instruções.|You should read the instructions carefully.|Ought to é próximo de should mas inclui to; carefully descreve como ler.
`);
englishUnit('B1 · Intermédio','E-mails profissionais',
 'Começa com Dear + nome ou Hello + nome, conforme formalidade. Could you e would you mind tornam pedidos corteses. Please find attached é uma fórmula formal para apresentar um anexo. Kind regards é uma despedida profissional.',
 'attached — em anexo; request — pedido; confirm — confirmar; regarding — relativamente a; regards — cumprimentos',`
Dear Marta, please find attached the invoice.|Cara Marta, segue em anexo a fatura.|Bom dia, segue em anexo o relatório.|Good morning, please find attached the report.|Please find attached é convencional; em PT natural, segue em anexo.
Could you confirm receipt of this email?|Poderias confirmar a receção deste e-mail?|Agradeço a tua ajuda.|Thank you for your help.|Confirm receipt é confirmar receção, sem traduzir receipt como recibo neste contexto.
I am writing regarding your recent request.|Escrevo relativamente ao teu pedido recente.|Gostaria de pedir um orçamento.|I would like to request a quotation.|Regarding introduz assunto; quotation é orçamento num contexto comercial.
Thank you for getting back to me.|Obrigada por me responderes.|Agradeço a confirmação.|Thank you for confirming.|Get back to someone significa responder/retomar contacto, não voltar fisicamente.
Would you mind sending the updated file?|Importar-te-ias de enviar o ficheiro atualizado?|Poderias esclarecer este ponto?|Could you clarify this point?|Would you mind exige -ing; could you exige verbo base.
Please let me know if you need further information.|Por favor, diz-me se precisares de mais informações.|Fico a aguardar a tua resposta.|I look forward to hearing from you.|Look forward to + -ing; é uma expressão habitual de fecho.
We apologise for the inconvenience. Kind regards.|Lamentamos o incómodo. Com os melhores cumprimentos.|Obrigada pela tua compreensão.|Thank you for your understanding.|Apologise for + nome/-ing; understand vira understanding depois de your.
`);
englishUnit('B1 · Intermédio','Condições possíveis',
 'O first conditional usa if + present simple, seguido de will + verbo base para um resultado futuro possível. O zero conditional usa presente nas duas orações para regras gerais. Unless equivale a if not.',
 'if — se; unless — a menos que; provided — desde que; otherwise — caso contrário; check — verificar',`
If I finish early, I will read another chapter.|Se acabar cedo, lerei outro capítulo.|Se chover, faremos os exercícios em casa.|If it rains, we will do the exercises at home.|Na oração com if, usa present (rains), não will rain.
If the file is damaged, make a new copy.|Se o ficheiro estiver danificado, faz uma nova cópia.|Se tiveres dúvidas, pergunta.|If you have questions, ask.|É uma condição seguida de instrução; a oração principal pode ser imperativo.
When I check the totals, I look for differences.|Quando verifico os totais, procuro diferenças.|Se uma fatura está incompleta, verificamo-la.|If an invoice is incomplete, we check it.|Present simple nas duas orações indica procedimento habitual.
We will miss the deadline unless we start today.|Não cumpriremos o prazo a menos que comecemos hoje.|Não envio o relatório se não estiver correto.|I will not send the report unless it is correct.|Unless já significa if not; não acrescentes outra negação.
If you send me the details, I can prepare the list.|Se me enviares os dados, posso preparar a lista.|Se terminares cedo, podes descansar.|If you finish early, you can rest.|Can também pode aparecer na consequência de uma condição.
You can use the template provided that it is up to date.|Podes usar o modelo desde que esteja atualizado.|Se o sistema falhar, guardaremos uma cópia local.|If the system fails, we will save a local copy.|Provided that indica condição necessária; up to date significa atualizado.
Check the reference; otherwise, the document may be filed incorrectly.|Verifica a referência; caso contrário, o documento pode ser arquivado incorretamente.|Se não encontrares a pasta, informa-me.|If you cannot find the folder, let me know.|Otherwise introduz consequência da falta de ação.
`);
englishUnit('B1 · Intermédio','Orações relativas e descrições',
 'Who refere pessoas; which refere coisas; that pode substituir who/which em muitas orações restritivas. Where indica lugar. Whose indica posse. As relativas não restritivas levam vírgulas e não usam that.',
 'who — que/quem; which — que/o qual; where — onde; whose — cujo; belong — pertencer',`
The colleague who helped me was very kind.|A colega que me ajudou foi muito simpática.|A pessoa que telefonou deixou uma mensagem.|The person who called left a message.|Who introduz informação sobre uma pessoa.
This is the file that I updated yesterday.|Este é o ficheiro que atualizei ontem.|A receita que escolhi é simples.|The pattern that I chose is simple.|That pode referir objetos em relativas restritivas.
The office where I work is near my home.|O escritório onde trabalho fica perto de casa.|Esta é a pasta onde guardo as faturas.|This is the folder where I keep the invoices.|Where localiza; keep significa guardar.
The supplier whose details are missing called us.|O fornecedor cujos dados estão em falta telefonou-nos.|A colega cujo relatório li está aqui.|The colleague whose report I read is here.|Whose liga o possuidor ao nome seguinte, não varia em género.
My planner, which I bought in December, is useful.|A minha agenda, que comprei em dezembro, é útil.|A biblioteca, que fecha às seis, é perto.|The library, which closes at six, is nearby.|Vírgulas isolam informação adicional; não uses that neste caso.
The book I started yesterday is fascinating.|O livro que comecei ontem é fascinante.|A música de que gosto é tranquila.|The music I like is calming.|Quando a relativa tem objeto, that pode ser omitido.
The document that belongs to this client is missing.|O documento que pertence a este cliente está em falta.|A pessoa que gere o arquivo está de férias.|The person who manages the archive is on holiday.|Belong to exige to; on holiday é a expressão britânica.
`);
englishUnit('B2 · Intermédio avançado','Discurso indireto',
 'No reported speech, say costuma introduzir o que foi dito; tell exige destinatário. Depois de said/told no passado, muitas vezes recuamos o tempo verbal (is → was, will → would), ajustando pronomes e referências temporais quando necessário.',
 'said — disse; told — disse a; asked — perguntou/pediu; reported — comunicou; explained — explicou',`
She said that the file was ready.|Ela disse que o ficheiro estava pronto.|Ele disse que precisava de ajuda.|He said that he needed help.|O presente da fala direta pode recuar para passado no relato.
The manager told me to check the totals.|O responsável disse-me para verificar os totais.|Ela disse-me para esperar.|She told me to wait.|Tell + destinatário + to + verbo exprime instrução relatada.
He asked whether the report had been sent.|Ele perguntou se o relatório tinha sido enviado.|Perguntou-me se eu tinha tempo.|He asked me whether I had time.|Whether/if introduz perguntas indiretas sem inversão.
She explained that she would reply the next day.|Ela explicou que responderia no dia seguinte.|Ele disse que chegaria cedo.|He said that he would arrive early.|Will pode passar a would quando relatamos futuro visto do passado.
They told us not to change the original.|Disseram-nos para não alterar o original.|Ela pediu-me para não fechar a janela.|She asked me not to close the window.|Not vem antes de to infinitive no pedido negativo.
He asked where I had saved the document.|Perguntou onde eu tinha guardado o documento.|Ela perguntou quando eu ia sair.|She asked when I was going to leave.|A ordem é sujeito + verbo nas perguntas indiretas.
The team reported that the issue had been resolved.|A equipa comunicou que o problema tinha sido resolvido.|O fornecedor confirmou que enviara a encomenda.|The supplier confirmed that he had sent the order.|Had + particípio descreve uma ação anterior ao momento do relato.
`);
englishUnit('B2 · Intermédio avançado','Voz passiva',
 'A passive voice forma-se com be no tempo adequado + particípio passado. Usa-se quando a ação ou objeto importa mais do que o agente. By introduz o agente se for relevante. Em português, por vezes a construção com se é mais natural.',
 'filed — arquivado; approved — aprovado; verified — verificado; processed — processado; stored — guardado',`
The invoices are filed by supplier.|As faturas são arquivadas por fornecedor.|Os documentos são classificados por data.|The documents are classified by date.|Are + particípio é presente passivo; by supplier/by date aqui indicam critério.
The report was approved yesterday.|O relatório foi aprovado ontem.|A mensagem foi enviada às três.|The message was sent at three.|Was + particípio é passivo no passado singular.
The files are being checked.|Os ficheiros estão a ser verificados.|A fatura está a ser processada.|The invoice is being processed.|Being marca uma ação passiva em curso.
The archive has been updated.|O arquivo foi atualizado.|As cópias já foram guardadas.|The copies have already been saved.|Have/has been + particípio liga a conclusão ao presente.
All entries must be verified before payment.|Todos os registos têm de ser verificados antes do pagamento.|O relatório deve ser revisto.|The report should be reviewed.|Modal + be + particípio forma a passiva modal.
The error could have been avoided.|O erro poderia ter sido evitado.|O documento poderia ter sido enviado mais cedo.|The document could have been sent earlier.|Could have been + particípio refere uma possibilidade passada não realizada ou incerta.
It was decided that the procedure would be revised.|Decidiu-se que o procedimento seria revisto.|Foi acordado que a reunião seria adiada.|It was agreed that the meeting would be postponed.|O sujeito it é impessoal na passiva; em PT, decidiu-se/foi decidido.
`);
englishUnit('B2 · Intermédio avançado','Narrar acontecimentos e passado perfeito',
 'Past perfect = had + particípio; situa ação anterior a outro momento passado. Past continuous = was/were + -ing; descreve contexto em curso. Usa past simple para o acontecimento principal.',
 'by the time — quando; before — antes de; afterwards — depois; realised — percebi; meanwhile — entretanto',`
By the time I arrived, the meeting had started.|Quando cheguei, a reunião já tinha começado.|Quando telefonei, ela já tinha saído.|By the time I called, she had already left.|Had started/left indica acontecimento anterior ao momento passado.
I was checking the archive when the phone rang.|Estava a verificar o arquivo quando o telefone tocou.|Estava a ler quando a luz se apagou.|I was reading when the light went out.|Ação em curso recebe past continuous; interrupção recebe past simple.
She realised that she had saved the wrong version.|Ela percebeu que tinha guardado a versão errada.|Percebi que tinha esquecido a agenda.|I realised that I had forgotten my planner.|Had + particípio mostra o que aconteceu antes da descoberta.
After we had checked the figures, we sent the report.|Depois de verificarmos os valores, enviámos o relatório.|Depois de ter lido o capítulo, escrevi o resumo.|After I had read the chapter, I wrote the summary.|Had read estabelece sequência; after também torna a ordem clara.
I had never tried that technique before Saturday.|Nunca tinha experimentado aquela técnica antes de sábado.|Nunca tinha usado essa aplicação antes.|I had never used that application before.|Past perfect descreve experiência antes de uma referência passada.
While I was writing, my colleague was organising the folders.|Enquanto eu escrevia, a minha colega organizava as pastas.|Enquanto eu estudava, o meu cão dormia.|While I was studying, my dog was sleeping.|While liga ações simultâneas em curso.
The printer had run out of paper, so I refilled it.|A impressora tinha ficado sem papel, por isso voltei a abastecê-la.|O autocarro já tinha partido quando cheguei.|The bus had already left when I arrived.|Run out of significa ficar sem; run é o particípio de run.
`);
englishUnit('B2 · Intermédio avançado','Phrasal verbs do quotidiano e trabalho',
 'Phrasal verbs combinam verbo e partícula; o significado pode divergir do verbo literal. Alguns são separáveis (put it away); outros não (look into it). Aprende a expressão como unidade e observa a posição do objeto.',
 'look into — investigar; follow up — dar seguimento; put away — arrumar; carry out — executar; set up — configurar',`
I will look into the discrepancy this afternoon.|Vou investigar a discrepância esta tarde.|Podes dar seguimento ao pedido?|Could you follow up on the request?|Look into e follow up on não são traduções literais; mantêm as partículas.
Please put the documents away after checking them.|Por favor, arruma os documentos depois de os verificares.|Arruma-os antes de saíres.|Put them away before you leave.|Put away é separável; com pronome, coloca them entre put e away.
We need to carry out a final review.|Precisamos de realizar uma revisão final.|Vou configurar uma nova pasta partilhada.|I am going to set up a new shared folder.|Carry out significa realizar; set up significa criar/configurar.
The system broke down during the update.|O sistema avariou durante a atualização.|Ficámos sem papel.|We ran out of paper.|Break down exprime avaria; run out of é ficar sem algo.
I have to catch up on my reading.|Tenho de pôr a leitura em dia.|Vou anotar o número de referência.|I will write down the reference number.|Catch up on introduz algo em atraso; write down significa anotar.
She handed in the completed form.|Ela entregou o formulário preenchido.|Não adies esta decisão.|Do not put off this decision.|Hand in significa entregar; put off significa adiar.
Could you go over the instructions with me?|Poderias rever as instruções comigo?|Descobri por que motivo o total estava errado.|I found out why the total was wrong.|Go over significa rever; find out significa descobrir informação.
`);
englishUnit('B2 · Intermédio avançado','Hipóteses e consequências imaginadas',
 'Second conditional: if + past simple, would + verbo base (situação hipotética presente/futura). Third conditional: if + had + particípio, would have + particípio (passado alternativo). Were é possível com I/he/she em hipóteses formais.',
 'would — iria/condicional; could — poderia; otherwise — de outro modo; regret — lamentar; hindsight — retrospetiva',`
If I had more time, I would learn another language.|Se tivesse mais tempo, aprenderia outra língua.|Se soubesse a resposta, explicar-ta-ia.|If I knew the answer, I would explain it to you.|O passado de had/knew marca hipótese, não necessariamente tempo passado.
If I were you, I would check the attachment.|Se estivesse no teu lugar, verificaria o anexo.|Se estivesse livre, iria caminhar.|If I were free, I would go for a walk.|If I were you é uma expressão convencional para conselho hipotético.
If we organised the archive differently, we might save time.|Se organizássemos o arquivo de outra forma, talvez poupássemos tempo.|Se treinasse mais, poderia melhorar.|If I practised more, I could improve.|Might e could apresentam consequência possível, não garantida.
If I had checked the reference, I would have noticed the error.|Se tivesse verificado a referência, teria reparado no erro.|Se tivesse saído cedo, teria chegado a horas.|If I had left early, I would have arrived on time.|Third conditional: had checked/left e would have noticed/arrived.
Had we received the invoice earlier, we could have processed it sooner.|Se tivéssemos recebido a fatura mais cedo, poderíamos tê-la processado antes.|Se tivesse sabido, teria pedido ajuda.|If I had known, I would have asked for help.|Had we received é inversão condicional formal; equivale a if we had received.
I wish I had asked more questions.|Quem me dera ter feito mais perguntas.|Quem me dera ter mais confiança.|I wish I had more confidence.|Wish + past perfect expressa arrependimento; wish + past simples expressa desejo presente.
If it had not rained, we would have gone for a walk.|Se não tivesse chovido, teríamos ido caminhar.|Se não tivesse perdido o ficheiro, não teria pedido uma cópia.|If I had not lost the file, I would not have requested a copy.|A negação mantém a estrutura had not / would not have.
`);
englishUnit('B2 · Intermédio avançado','Nuances, probabilidade e prudência',
 'May/might/could exprimem possibilidade. Must pode indicar dedução forte, não obrigação. Can’t pode indicar impossibilidade lógica. Para passado, usa modal + have + particípio. Prefere linguagem cautelosa quando há incerteza.',
 'likely — provável; unlikely — improvável; suggest — sugerir; seem — parecer; evidence — indícios/provas',`
The missing file may be in another folder.|O ficheiro em falta pode estar noutra pasta.|O total talvez esteja incorreto.|The total might be incorrect.|May/might exprimem possibilidade; não afirmam certeza.
She must be busy, given the number of emails.|Ela deve estar ocupada, tendo em conta o número de e-mails.|Ele deve estar a trabalhar.|He must be working.|Must + verbo pode ser dedução baseada em indícios.
That cannot be the original; the date is different.|Esse não pode ser o original; a data é diferente.|Não pode ter sido a mesma fatura.|It cannot have been the same invoice.|Cannot + have been exprime dedução negativa sobre passado.
We may have overlooked the attachment.|Podemos ter deixado passar o anexo.|Ela talvez tenha interpretado mal a mensagem.|She might have misunderstood the message.|Modal + have + particípio situa possibilidade no passado.
The delay is likely to affect the schedule.|É provável que o atraso afete o calendário.|É pouco provável que chova amanhã.|It is unlikely to rain tomorrow.|Likely/unlikely + infinitivo ou that-clause expressa probabilidade.
The figures appear to be consistent with the report.|Os valores parecem ser coerentes com o relatório.|Os dados sugerem que o processo melhorou.|The data suggest that the process has improved.|Appear e suggest evitam afirmar mais do que os dados permitem.
There seems to be a discrepancy, but further checks are needed.|Parece haver uma discrepância, mas são necessárias verificações adicionais.|Talvez seja demasiado cedo para tirar conclusões.|It may be too early to draw conclusions.|There seems to be introduz hipótese; draw conclusions é tirar conclusões.
`);
englishUnit('C1 · Introdução ao avançado','Registo formal e reformulação profissional',
 'No registo profissional, privilegia frases claras, precisas e respeitadoras. Usa expressões como with regard to, in accordance with, subject to e as requested apenas quando úteis. Evita traduções literais de fórmulas portuguesas.',
 'in accordance with — em conformidade com; subject to — sujeito a; outstanding — pendente; enclosed — junto/anexo; discrepancy — discrepância',`
With regard to your enquiry, we can confirm that the documents are available.|Relativamente ao teu pedido de informação, podemos confirmar que os documentos estão disponíveis.|Em resposta ao teu pedido, envio o formulário atualizado.|In response to your request, I am sending the updated form.|With regard to introduz assunto; in response to introduz resposta.
The payment remains subject to final approval.|O pagamento continua sujeito à aprovação final.|A proposta está sujeita a confirmação.|The proposal is subject to confirmation.|Subject to exprime dependência de condição; não implica autorização já dada.
Please review the outstanding items before the meeting.|Por favor, revê os assuntos pendentes antes da reunião.|Existem três questões ainda por resolver.|There are three outstanding issues.|Outstanding significa pendente neste contexto, não excelente.
In accordance with the agreed procedure, the records have been archived.|Em conformidade com o procedimento acordado, os registos foram arquivados.|Os documentos serão tratados segundo as instruções.|The documents will be processed in accordance with the instructions.|In accordance with exprime conformidade; process é tratar/processar.
I would appreciate it if you could provide the revised quotation.|Agradeceria que pudesses enviar o orçamento revisto.|Agradecia que confirmasses a data de entrega.|I would appreciate it if you could confirm the delivery date.|Would appreciate it if + could é pedido cortês, não literal «apreciaria isso».
Please note that the previous version is no longer valid.|Nota, por favor, que a versão anterior já não é válida.|Informamos que o prazo foi alterado.|Please note that the deadline has been changed.|Please note that introduz aviso neutro; no longer é já não.
Should you require clarification, please contact us.|Caso necessites de esclarecimentos, contacta-nos, por favor.|Caso precises de mais informações, diz-me.|Should you need further information, please let me know.|Should you require é inversão condicional formal, equivalente a if you require.
`);
englishUnit('C1 · Introdução ao avançado','Argumentação, concessão e precisão',
 'Conectores avançados estabelecem relações lógicas. Whereas contrasta elementos; nevertheless concede um ponto sem abandonar a conclusão; insofar as limita o alcance. Usa not only... but also para acrescentar informação paralela.',
 'whereas — ao passo que; nevertheless — ainda assim; insofar as — na medida em que; albeit — embora; nonetheless — não obstante',`
The new system reduces duplication, whereas the old one relies on manual checks.|O novo sistema reduz a duplicação, ao passo que o antigo depende de verificações manuais.|O primeiro método é rápido, enquanto o segundo é mais rigoroso.|The first method is fast, whereas the second is more thorough.|Whereas contrasta características; rely on significa depender de.
The process was time-consuming; nevertheless, it improved accuracy.|O processo demorou bastante; ainda assim, melhorou a exatidão.|A tarefa era complexa; contudo, conseguimos concluí-la.|The task was complex; nevertheless, we managed to complete it.|Nevertheless exprime concessão entre frases; managed to significa conseguiu.
The change is useful insofar as it makes the documents easier to locate.|A alteração é útil na medida em que facilita a localização dos documentos.|A proposta é viável na medida em que existem recursos suficientes.|The proposal is feasible insofar as sufficient resources are available.|Insofar as limita a afirmação; feasible quer dizer exequível/viável.
The results were encouraging, albeit preliminary.|Os resultados foram animadores, embora preliminares.|A solução funcionou, embora de forma temporária.|The solution worked, albeit temporarily.|Albeit introduz concessão curta, frequentemente adjetivo ou advérbio.
Not only did she identify the error, but she also corrected it.|Ela não só identificou o erro como também o corrigiu.|Não só elaborei a lista, como também a verifiquei.|Not only did I prepare the list, but I also checked it.|Not only no início da oração provoca inversão com did.
While the proposal has merit, its implementation requires further analysis.|Embora a proposta tenha mérito, a sua implementação exige uma análise adicional.|Apesar de a ideia ser interessante, é preciso testá-la.|While the idea is interesting, it needs to be tested.|While pode introduzir contraste concessivo, não apenas simultaneidade.
There is insufficient evidence to determine whether the change is sustainable.|Não há provas suficientes para determinar se a alteração é sustentável.|É importante distinguir factos de interpretações.|It is important to distinguish facts from interpretations.|Insufficient evidence evita afirmar uma conclusão indevida; distinguish X from Y.
`);
englishUnit('C1 · Introdução ao avançado','Traduções naturais e síntese avançada',
 'Traduz ideias e registo, não palavra a palavra. Considera colocação de palavras, expressões idiomáticas e o contexto. Em e-mails, evita falsos amigos: actually = na realidade, eventually = por fim, assist = ajudar (attend = assistir a/participar).',
 'address an issue — tratar de um problema; take into account — ter em conta; eventually — por fim; actually — na realidade; attend — participar/comparecer',`
We need to address the underlying issue rather than merely correct the symptoms.|Precisamos de tratar o problema de fundo, em vez de corrigir apenas os sintomas.|Devemos ter em conta o contexto antes de decidir.|We should take the context into account before making a decision.|Address, neste contexto, é tratar/abordar; take into account é ter em conta.
The discrepancy eventually came to light during the annual review.|A discrepância acabou por vir a ser descoberta durante a revisão anual.|Na realidade, a alteração ainda não foi aprovada.|Actually, the change has not been approved yet.|Eventually significa por fim/acabou por; actually significa na realidade, não atualmente.
She attended the training session and assisted a colleague afterwards.|Ela participou na sessão de formação e ajudou uma colega depois.|Assisti à reunião e tomei apontamentos.|I attended the meeting and took notes.|Attend é comparecer/assistir a; assist é ajudar.
It is worth bearing in mind that progress is rarely linear.|Vale a pena ter presente que o progresso raramente é linear.|Não devemos perder de vista o objetivo a longo prazo.|We should not lose sight of the long-term goal.|Worth + -ing e bear in mind são expressões fixas; traduz naturalmente.
Had the instructions been clearer, the misunderstanding might have been avoided.|Se as instruções tivessem sido mais claras, talvez se tivesse evitado o mal-entendido.|A decisão deve ser revista à luz dos novos dados.|The decision should be reconsidered in light of the new data.|Inversão had + sujeito + particípio equivale a if; in light of = à luz de.
Although considerable progress has been made, there is still scope for improvement.|Embora se tenha registado um progresso considerável, ainda há margem para melhorar.|No final do percurso, consigo reconhecer os progressos que fiz e aquilo que ainda quero aprender.|At the end of the journey, I can recognise the progress I have made and what I still want to learn.|Scope for improvement significa margem para melhorar; recognise the progress expressa reconhecimento de evolução.
The aim is to streamline the workflow without compromising accuracy or confidentiality.|O objetivo é simplificar o fluxo de trabalho sem comprometer a exatidão nem a confidencialidade.|O relatório deve ser conciso, mas suficientemente detalhado para permitir uma decisão informada.|The report should be concise yet sufficiently detailed to enable an informed decision.|Streamline significa tornar processo mais eficiente; yet contrasta concisão e detalhe.
`);
function englishLesson(k){
 const n=dayIndex(k),u=englishUnits[Math.floor(n/7)],row=u.days[n%7];
 return{level:u.level,topic:u.topic,rule:u.rule,vocab:u.vocab,enSource:row[0],ptSolution:row[1],ptSource:row[2],enSolution:row[3],note:row[4],unit:Math.floor(n/7)+1,day:n%7+1};
}
function englishTasks(k){
 const lesson=englishLesson(k);
 return [
  {area:'english',id:'english-en-pt',title:'Inglês → Português',body:'Lê a frase em inglês e tenta transmitir o seu sentido em português de Portugal. Não consultes primeiro a solução.',english:{direction:'en-pt',source:lesson.enSource,solution:lesson.ptSolution,english:lesson.enSource,lesson}},
  {area:'english',id:'english-pt-en',title:'Português → Inglês',body:'Agora traduz esta frase para inglês. Usa o tema gramatical de hoje; não precisas de seguir exatamente as mesmas palavras da resposta-modelo.',english:{direction:'pt-en',source:lesson.ptSource,solution:lesson.enSolution,english:lesson.enSolution,lesson}}
 ];
}
