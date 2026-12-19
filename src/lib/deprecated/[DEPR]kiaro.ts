// import type { Feitiço, Personagem } from "./personagem"

// //Hardcoded por enquanto (TO-DO)
// const feiticos_angelo:Feitiço[] = [
//     {
//         nome: "Paleta de Cores",
//         nível: 0,
//         custo: 0,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Sem Cor",
//             conjuração: "Ação Livre / Ação Bônus",
//             alcance: "Toque / 9m",
//             alvo: "Um Objeto",
//             duração: "Cena ou até ser consumido, o que for menor",
//             requisitos: ["Fácil, +2PE | Tocar ou estar no alcance de um objeto que contém a cor desejada",]
//         },
//         descrição: {
//             mecânica:   "\t\t\tVocê extrai uma cor de um objeto - como ação livre para toque, ou como ação bônus para alcance 9m -, e imbui sua Técnica Amaldiçoada naquela cor. Enquanto estiver com uma cor infundida, você recebe um dos efeitos descritos mais a frente, de acordo com a cor extraída. Você pode consumir essa cor e canalizá-la em um Feitiço de mesma cor para utilizá-lo, perdendo os efeitos de infusão da cor. O efeito de infusão de uma cor também vale pro Feitiço que gastar essa cor."
//                         + "\n\n\t\t\t\t-Vermelho: Objetos se afastando do observador sofrem desvio pro vermelho, por causa do efeito Doppler. Para quaisquer efeitos com alcance maior que corpo-a-corpo, você conta como se estivesse a 3 metros a mais do que realmente está."
//                         + "\n\t\t\t\t-Azul: Objetos se aproximando do observador sofrem desvio pro azul, por causa do efeito Doppler. Para quaisquer efeitos seus, o alvo conta como se estivesse a 3 metros a menos do que realmente está."
//                         + "\n\t\t\t\t-Verde: Verde está associado, entre outros, a sustentabilidade e saúde. Você recicla os resquícios de energia amaldiçoada desperdiçada pela sua técnica em uma camada protetora. A cada 3 PE gastos enquanto sob esse efeito, você ganha 2 PV temporários, até um máximo de 2x o seu nível."
//                         + "\n\t\t\t\t-Amarelo: Amarelo está associado a chamar a atenção ou induzir a ficar atento. Você aprimora a capacidade de atenção da sua mente, recebendo +1 em Percepção e em Testes de Resistência de Astúcia."
//                         + "\n\t\t\t\t-Laranja: Laranja é a cor do fogo. Você irradia chamas ao seu redor, incendeando inimigos a até 3m de você. Inimigos incendeados recebem 1d4 de dano Queimante a cada turno, até que passem em um TR de Fortitude."
//                         + "\n\t\t\t\t-Roxo: É a maior frequência no espectro da luz visível, e também a que carrega mais energia. Você sobrecarrega seus Feitiços e Aptidões com energia púrpura, causando +4 de dano em Feitiços e Aptidões de dano."
//                         + "\n\t\t\t\t-Rosa: ?"
//                         + "\n\t\t\t\t-Marrom: Essa cor é associada a diversos elementos de terreno: solo, lama, buracos, troncos e raízes, etc. Você se adapta a esses elementos, ignorando terreno difícil."
//                         + "\n\t\t\t\t-Branco: Uma cor especial, a mistura de todas as cores-luz - ou especificamente das cores Vermelho, Verde e Azul, no modelo RGB. Se estiver com essas três cores infundidas, você pode gastar uma Ação Bônus para misturá-las, formando e infundindo a cor Branco. Você se sobrecarrega com todas as cores, uma amálgama de possibilidades, recebendo todos os benefícios das outras cores, mas fica Desorientado e Desprevinido até dissipar o efeito. Alternativamente, você pode infundir a cor branca diretamente (como Toque e Ação Bônus), mas não receber esses efeitos, nem negativos nem positivos; alguns Feitiços Brancos não podem ser conjurados com esse método."
//                         + "\n\n\t\t\tUma mesma cor de um mesmo objeto só pode ser extraída uma vez por cena. Você pode ter até 3 cores infundidas simultaneamente, mas você gasta 1 PE por rodada se tiver duas e 3 PE por rodada se tiver três. Bônus de mesma cor não acumulam. Todas as cores infundidas são perdidas no fim da cena. Você pode descartar uma cor a qualquer momento como ação livre.",
//             narrativa: "\t\t\t"
//         },
//         observações: [
//             "O feitiço tem um requisito fácil, que é absorver a cor de um objeto, nisso ela ganha +2PE (que não aumentam o custo, mas permite ela ser mais forte), se tornando equivalente a um feitiço de 1o nível. Eu segui as tabelas a partir da página 217 do livro pra balancear os efeitos, usando nível 1 e duração duradoura/sustentada.",
//             "O branco é um Voto Próprio Médio Temporário, por isso é mais forte",
//         ]
//     },
//     {
//         nome: "Pincelar",
//         nível: 1,
//         custo: 1,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Branco",
//             conjuração: "Ação Comum (ou Ação Bônus / Reação)",
//             alcance: "12m",
//             requisitos: [
//                 "Médio, +4PE/+2d | Ter a cor Branco infundida",
//                 "Médio, +4PE/+2d | Estar empunhando o Pincel Amaldiçoado",                
//             ]
//         },
//         descrição: {
//             mecânica:   "\t\t\tVocê pinta em pleno ar qualquer coisa que imaginar, trazendo-a à realidade."
//                         + "\n\t\t\t\t• No geral, as propriedades da coisa pintada se mantêm, como aparência, peso, textura, etc."
//                         + "\n\t\t\t\t• Você pode pintar uma única coisa de até tamanho Grande (de OPRPG pq F&M n tem tamanho. ex: cavalo)."
//                         + "\n\t\t\t\t• Você só pode pintar em espaços desocupados."
//                         + "\n\t\t\t\t• A Pintura dura até o fim da cena."
//                         + "\n\t\t\t\t• Qualquer dano proveniente de uma Pintura está limitado a 3d8, o tipo pode variar."
//                         + "\n\t\t\t\t• Se a Pintura for equivalente a algum item, ele dever de até Custo 2."
//                         + "\n\t\t\t\t• A Pintura pode ser equivalente a um Shikigami, sendo ele de até Terceiro Grau e com 1 Ação/Característica a menos, independente do grau. Você ainda pode adicionar ações/características como em invocações comuns, gastando os PE apropriados ao invocar. Por causa desse uso, o usuário tem seu PE máximo reduzido em 1."
//                         + "\n\t\t\t\t• A Pintura ainda é feita de tinta, então Pinturas que forem estruturas, shikigamis ou objetos têm 15 PV."
//                         + "\n\n\t\t\tEste Feitiço pode ser conjurado como Ação Bônus ou Reação, mas nesses casos a capacidade dele diminui em uma e duas categorias, respectivamente. Isto é:"
//                         + "\n\t\t\t\t• Grande > Médio > Pequeno"
//                         + "\n\t\t\t\t• Cena > Três Rodadas > Uma Rodada"
//                         + "\n\t\t\t\t• 3d8 > 1d8 > Não pode causar dano"
//                         + "\n\t\t\t\t• Custo 2 > Custo 1 > Custo 0"
//                         + "\n\t\t\t\t• Terceiro Grau > Quarto Grau > Nenhum"
//                         + "\n\t\t\t\t• 15 PV > 10 PV > 5 PV"
//                         + "\n\t\t\tConjurar com ações menores diminui o tempo disponível para pintar, limitando a Pintura a imagens mais simples. Por exemplo, seria inviável pintar fielmente uma pessoa com uma Reação, mas talvez seria viável pintar um boneco de palito."
//                         ,
//             narrativa: "\t\t\tO mundo todo é minha tela em branco."
//         },
//         observações: [
//             "O balanceamento foi meio no instinto.",
//             "Pros itens e shikigamis, eu considerei um nível acima na tabela do livro, pq tem 2 requisitos médios e a vida e dano são limitados independente do nível",
//             "O Feitiço parece bem forte, mas tem dois requisitos médios e ainda é um Feitiço Branco, ent dá um desconto",
//             "Marca Registrada reduz o custo em 1 PE"
//         ]
//     },
//     {
//         nome: "Radiação de Corpo Negro",
//         nível: 1,
//         custo: 2,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Vermelho",
//             conjuração: "Ação Comum",
//             alcance: "6m",
//             alvo: "Uma Criatura",
//             requisitos: ["Médio, +4PE/+2d | Ter a cor Vermelho infundida",]
//         },
//         descrição: {
//             mecânica: "\t\t\tVocê emite um feixe concentrado de luz vermelha e infravermelha em um alvo, irradiando-o e causando fortes queimaduras em seu corpo. O alvo sofre 6d8 de dano Queimante. Se for bem-sucedido num Teste de Resistência de Fortitude, sofre apenas metade do dano e evita a condição.",
//             narrativa: "\t\t\tRadiação de Corpo Negro é a energia térmica que um corpo emite na forma de luz, normalmente infravermelha. Objetos muito quentes, o suficiente pra esquentar outros objetos por irradiação, chegam a emitir luz vermelha."
//         },
//         observações: ["(3d/12m) (+2d req.) (+1d/-6m)"]
//     },
//     {
//         nome: "Dupla Imagem",
//         nível: 1,
//         custo: 2,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Verde",
//             conjuração: "Reação + Ação Bônus + Ação Comum",
//             alcance: "60m",
//             alvo: "Uma Criatura",
//             requisitos: ["Médio, +4PE/+2d | Ter a cor Verde infundida", "Médio, +4PE/+2d | Alvo ter conjurado um feitiço de nível 1 ou inferior nessa rodada + uso de várias ações",]
//         },
//         descrição: {
//             mecânica: "\t\t\tQuando um Feitiço de nível igual ou inferior a este é conjurado em seu campo de visão e dentro do alcance, você pode usar uma Reação pra espelhar a imagem daquele Feitiço, criando um reflexo. Até o fim de seu próximo turno, você pode usar uma Ação Bônus para focalizar esse reflexo em si mesmo, temporariamente tendo-o como se fosse seu. Até o fim do outro turno (o segundo após espelhar), você pode gastar 2 PE e uma Ação Comum ou a ação original do Feitiço, o que for maior, para replicar a conjuração dele, podendo ser em sua versão base ou com Votos.\n\t\tAlém disso, você pode aplicar duas melhorias de ritual nele. Você conjura o Feitiço como se fosse seu, tomando quaisquer decisões necessárias para conjurá-lo. Não se pode espelhar Feitiços de um mesmo alvo mais de uma vez na mesma cena.",
//             narrativa: "\t\t\tEmbora possa se pensar que espelhos são brancos, prateados ou cinzas, eles na verdade refletem a luz verde ligeiramente melhor do que qualquer outra cor, fazendo com que sejam levemente esverdeados, apesar de ser difícil perceber. Isso acontece porque o vidro comum usado na fabricação absorve levemente os outros espectros de luz e reflete com mais intensidade a faixa do verde."
//         },
//         observações: ["(12m) (+4PE req. -> +24m) (+4PE req. -> +24m) (+2 melhorias de ritual ação completa, usadas no feitiço copiado)"]
//     },
//     {
//         nome: "Brilho Acalentador",
//         nível: 1,
//         custo: 2,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Amarelo",
//             conjuração: "Ação Comum",
//             alcance: "12m",
//             alvo: "Uma Quantidade de Criaturas à sua Escolha",
//             requisitos: ["Médio, +4PE/+2d | Ter a cor Amarelo infundida",]
//         },
//         descrição: {
//             mecânica: "\t\t\tVocê replica o brilho aconchegante do Sol num ponto acima de você, reconfortando seus aliados. Todas as Criaturas escolhidas no alcance recebem 4d6 PV Temporários.",
//             narrativa:  "\t\t\tNada como sentir sobre a pele a luz quente do amanhecer, após uma noite fria e escura."
//                         + "\n\t\t\tO Sol na verdade é branco, mas o vemos amarelo porque a atmosfera espalha a luz azul e violeta que ele emite, e o que sobra é uma cor amarelada."
//         },
//         observações: ["(2d) (+2d req.)"]
//     },
//     // {
//     //     nome: "Nome",
//     //     nível: 1,
//     //     custo: 2,
//     //     tipo: "Ativo",
//     //     caracteristicas: {
//     //         cor: "Cor",
//     //         conjuração: "Ação Comum",
//     //         alcance: "6m",
//     //         alvo: "Uma Criatura",
//     //         requisitos: ["Médio, +4PE/+2d | Ter a cor Vermelho infundida",]
//     //     },
//     //     descrição: {
//     //         mecânica: "\t\t\t",
//     //         narrativa: "\t\t\t"
//     //     },
//     //     observações: ["(2d) (+2d req.)"]
//     // },
// ]

// //Hardcoded por enquanto (TO-DO)
// export const kiaro:Personagem = {
//     nome: "Kiaro De Angelis",
//     origem: "Inato",
//     especialização: "Especialista em Técnica",
//     nível: 2,
//     grau: 4,
//     atributo_cd_especialização: "sabedoria",
//     atributos: {
//         força: 10,
//         destreza: 14,
//         constituição: 10,
//         inteligência: 13,
//         sabedoria: 14,
//         presença: 12,
//     },
//     stats: {
//         pv_atual: 15,
//         pv_temp: 0,
//         pe_atual: 14,
//         pe_temp: 0,
//         integridade_atual: 15,
//         rds: []
//     },
//     bônus: {
//         pv_max: [],
//         pe_max: [{fonte:"Pincelar: Shikigami", valor:-1}],
//         defesa: [],
//         deslocamento: [],
//         atenção: [],
//         iniciativa: [],
//         cd_especialização: [],
//         cd_técnica: [{valor:1, fonte:"Chaveiro Canalizador"}],
//         perícias: [],
//         testes_resistência: [],
//         atributos: {
//             força: [],
//             destreza: [],
//             constituição: [],
//             inteligência: [{valor:1, fonte:"Bônus em Atributo"}],
//             sabedoria: [{valor:2, fonte:"Bônus em Atributo"}],
//             presença: [],
//         }
//     },
//     técnica: {
//         nome: "Aquarela",
//         descrição: "\t\t\tA técnica permite conjurar fenômenos, manifestar características e aplicar efeitos associados diretamente a cores específicas, seja por aspectos do universo ou pela concepção humana."
//                     + "\n\t\t\tComo parte da técnica, você recebe também os seguintes itens:"
//                     + "\n\t\t\t\t• Um tablete com vários círculos coloridos, feitos de acrílico, similar a uma paleta de cores. Ocupa 1 espaço."
//                     + "\n\t\t\t\t• Um pincel imbuído com sua Técnica, usado para conjurar alguns Feitiços. Ocupa 1 espaço"
//                     ,
//         atributo: "sabedoria",
//         feitiços: feiticos_angelo,
//         expansão: null,
//         máxima: null,
//     },
//     perícias: {
//         acrobacia: "Destreinado",
//         atletismo: "Destreinado",
//         direção: "Destreinado",
//         enganação: "Destreinado",
//         feitiçaria: "Treinado",
//         furtividade: "Destreinado",
//         história: "Destreinado",
//         intimidação: "Destreinado",
//         intuição: "Treinado",
//         investigação: "Treinado",
//         medicina: "Destreinado",
//         ocultismo: "Treinado",
//         ofício: "Treinado",
//         percepção: "Mestre",
//         performance: "Destreinado",
//         persuasão: "Destreinado",
//         prestidigitação: "Treinado",
//         sobrevivência: "Destreinado",
//         tecnologia: "Destreinado",
//         teologia: "Destreinado",
//     },
//     testes_resistência: {
//         astúcia: "Destreinado",
//         fortitude: "Destreinado",
//         integridade: "Destreinado",
//         reflexos: "Destreinado",
//         vontade: "Treinado",
//     },
//     habilidades: [

//         // Nível 1
//         {
//             nome: "Bônus em Atributo",
//             tipo: "Característica de Origem (Inato)",
//             descrição: "\t\t\tUm inato aumenta o valor de um atributo em 2 pontos [Inteligência] e o de outro em 1 ponto [Sabedoria].",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Talento Natural",
//             tipo: "Característica de Origem (Inato)",
//             descrição: "\t\t\tUm inato é talentoso, tendo a energia amaldiçoada como algo natural para si. Você recebe um Talento [Afinidade Com Técnica] a sua escolha no 1° nível. Além disso, uma única vez a partir do 4° nível, você pode escolher receber um talento adicional a sua escolha ao subir de nível.",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Afinidade Com Técnica",
//             tipo: "Talento Geral (Talento Natural)",
//             descrição: "\t\t\tCom uma afinidade superior com a sua técnica amaldiçoada, você consegue a desenvolver melhor, criando mais extensões dela. Ao obter esse talento, você recebe um Feitiço adicional [Dupla Imagem]. Nos níveis 5, 10, 15 e 20 você recebe mais um Feitiço adicional.",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Marca Registrada",
//             tipo: "Característica de Origem (Inato)",
//             descrição: "\t\t\tSua técnica é inata e exclusiva para si, o que o torna naturalmente mais familiar com ela. Sendo capaz de usá-la de diferentes formas, uma delas se destaca como a sua marca registrada. Você recebe um Feitiço adicional [Pincelar], o qual terá o seu custo reduzido em 1 PE.",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Domínio dos Fundamentos",
//             tipo: "Habilidade Base de Especialista em Técnica",
//             descrição:  "\t\t\tComo um especialista em técnicas, você tem uma maior dominância sobre os fundamentos da energia amaldiçoada e das suas habilidades. Você aprende duas das Mudanças de Fundamento abaixo no primeiro nível [Cruel e Potente] e uma adicional no nível 12."
//                         + "\n\n\t\t\t\t• Feitiço Cruel: Quando usar um Feitiço que força um Teste de Resistência você pode gastar 1 ponto de energia amaldiçoada para aumentar a CD do teste em 2 ou 2 pontos para aumentar em 4."            
//                         + "\n\t\t\t\t• Feitiço Distante. Quando usar um Feitiço a distância, você pode gastar 2 pontos de energia amaldiçoada para dobrar seu alcance. Caso seja um Feitiço corpo-a-corpo, você pode gastar 2 pontos de energia para a dar um alcance de 9 metros."
//                         + "\n\t\t\t\t• Feitiço Duplicado. Uma vez por rodada, quando usar um Feitiço de dano cujo alvo seja apenas uma criatura, você pode gastar pontos de energia para dar um segundo alvo a habilidade. O custo é igual ao dobro do nível do Feitiço (considere 1 para Feitiços nível 0)."
//                         + "\n\t\t\t\t• Feitiço Expansivo. Quando usar um Feitiço em área, você pode gastar 3 pontos de energia amaldiçoada para aumentar a área em um valor igual a metade da área padrão (1,5x do total)."
//                         + "\n\t\t\t\t• Feitiço Potente. Quando usar um Feitiço de dano, você pode gastar 2 pontos de energia amaldiçoada e rolar novamente uma quantidade de dados de dano igual ao seu modificador de Inteligência ou Sabedoria, utilizando os melhores resultados."
//                         + "\n\t\t\t\t• Feitiço Preciso. Quando usar um Feitiço que utilize um teste de ataque, você pode gastar 1 ponto de energia amaldiçoada para receber +2 de acerto ou 2 pontos de energia amaldiçoada para receber +4 de acerto."
//                         + "\n\t\t\t\t• Feitiço Rápido. Uma vez por rodada, quando for utilizar um Feitiço cuja conjuração seja uma Ação Completa ou Comum, você pode gastar PE para reduzir seu custo em ação em um (Completa para Comum ou Comum para Bônus). O custo é igual ao dobro do nível do Feitiço (considere 1 para Feitiços nível 0). Pré-Requisito: Nível 6.",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Feitiço Cruel",
//             tipo: "Mudança de Fundamento (Domínio dos Fundamentos)",
//             descrição: "\t\t\tQuando usar um Feitiço que força um Teste de Resistência você pode gastar 1 ponto de energia amaldiçoada para aumentar a CD do teste em 2 ou 2 pontos para aumentar em 4.",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Feitiço Potente",
//             tipo: "Mudança de Fundamento (Domínio dos Fundamentos)",
//             descrição: "\t\t\tQuando usar um Feitiço de dano, você pode gastar 2 pontos de energia amaldiçoada e rolar novamente uma quantidade de dados de dano igual ao seu modificador de Inteligência ou Sabedoria, utilizando os melhores resultados.",
//             obtida_no_nível: 1
//         },
//         {
//             nome: "Conjuração Aprimorada",
//             tipo: "Habilidade Base de Especialista em Técnica",
//             descrição:  "\t\t\tTodos podem utilizar Feitiços, mas você consegue os aprimorar e extrair um maior potencial. Sempre que utilizar um Feitiço que cause dano, você soma um bônus ao total de dano causado baseado no nível do Feitiço, de acordo com a tabela abaixo."
//                         + "\n\n\t\t\t\tNível do Feitiço | Bônus de Dano"
//                         + "\n\t\t\t\tNível 1 | Modificador de Atributo"
//                         + "\n\t\t\t\tNível 2 | Modificador de Atributo"
//                         + "\n\t\t\t\tNível 3 | Dobro do Modificador de Atributo"
//                         + "\n\t\t\t\tNível 4 | 2x Mod. de Atributo + Nível do Personagem"
//                         + "\n\t\t\t\tNível 5 | 2x Mod. de Atributo + 2x Nível do Personagem"
//                         + "\n\t\t\t\tTécnica Máxima | 3x Mod. de Atributo + 3x Nível do Personagem"
//                         + "\n\n\t\t\tAlém disso, você passa a receber novos Feitiços em todo nível, ao invés de apenas nos níveis pares."
//             ,
//             obtida_no_nível: 1
//         },

//         // Nível 2
//         {
//             nome: "Feitiço Adicional",
//             tipo: "(Conjuração Aprimorada)",
//             descrição: "\t\t\tRecebe um Feitiço adicional por subir de nível [Brilho Acalentador].",
//             obtida_no_nível: 2
//         },
//         {
//             nome: "Explosão Encadeada",
//             tipo: "Habilidade de Especialista em Técnicas (Especialização)",
//             descrição: "\t\t\tUm bom desempenho em uma conjuração o permite aumentar o poder destrutivo, encadeando a força. Ao rolar o dano máximo em um dado de dano de um Feitiço de dano, você rola mais um dado de dano de mesmo valor, adicionando o resultado ao total de dano. Tal habilidade funciona apenas uma vez por dado do Feitiço: caso role-se um dado adicional por causa de Explosão Encadeada, e tal seja dano máximo, não se ativa novamente.",
//             obtida_no_nível: 2
//         },
//         {
//             nome: "Comida da Liza",
//             tipo: "Bônus Temp. de Comida",
//             descrição: "\t\t\Recebe um bônus de +4 em 2 TRs, +4 na Defesa até o próximo descanso e pode realizar dois testes com vantagem.",
//             obtida_no_nível: 2
//         },
//         // {
//         //     nome: "Nome",
//         //     tipo: "Tipo (Origem)",
//         //     descrição: "\t\t\t",
//         //     obtida_no_nível: 2
//         // },
//     ],
//     níveis_aptidão: {
//         aura: 0,
//         controle_leitura: 0,
//         barreira: 1,
//         domínio: 0,
//         energia_reversa: 0,
//     },
//     aptidões: [
//         {
//             nome: "Técnicas de Barreira",
//             tipo: "Barreira",
//             descrição:  "\t\t\tVocê se torna capaz de erguer e manipular barreiras, as quais podem ser usadas para defender o usuário ou prender oponentes. Você pode criar, como uma Ação Comum, até 6 paredes ao seu redor, com cada parede custando 1 ponto de energia amaldiçoada."
//                         + "\n\t\t\tCada parede erguida tem 1,5 metros de tamanho, e vida igual a 5 + seu nível de aptidão em Barreiras multiplicado por metade do seu nível de personagem."
//                         + "\n\t\t\tPodem servir tanto como obstáculo como uma maneira de prender seus inimigos. Você pode as manipular e mover usando outra ação comum."
//                         + "\n[Pré-Requisito: Nível de Aptidão em Barreira 1]",
//             obtida_no_nível: 2
//         }
//     ],
//     inventário: [
//         {
//             nome: "Pincel Iridescente",
//             descrição: "Um pincel feito de madeira de cedro-rosa com peças de alumínio e cerdas de nylon. Ele é infundido com energia amaldiçoada da técnica Aquarela, usado para conjurar alguns de seus Feitiços.",
//             espaços: 1,
//             custo: 0,
//         },
//         {
//             nome: "Tablete de Cores",
//             descrição: "Um tablete de madeira retangular com vários círculos coloridos, feitos de acrílico, similar a uma paleta de cores. Contém todas as cores usadas em Aquarela.",
//             espaços: 1,
//             custo: 0,
//         },
//         {
//             nome: "Leque",
//             descrição: "- 1d6 Ct/Im\n- Crítico 18\n- Fineza, enérgica, leve, especial\n\t\tVocê pode alternar entre usar o leque fechado, que causa dano de impacto, ou o leque aberto, que causa dano cortante. Alternar dentro de combate é uma ação livre. Enquanto fechado, conta como parte do grupo bastão; enquanto aberto, conta como parte do grupo faca. O leque também concede +2 em testes de Enganação para Fintar.",
//             espaços: 1,
//             custo: 1,
//         },
//         {
//             nome: "Uniforme Comum",
//             descrição: "Uniforme comum de aluno da escola Jujutsu. Define a Defesa como o valor padrão do sistema.",
//             espaços: 1,
//             custo: 0,
//         },
//         {
//             nome: "Kit de Ferramentas de Canalizador",
//             descrição: "O kit de ferramentas de canalizador é um conjunto de peculiares amuletos, pérolas e outros itens espirituais, que permitem canalizar energia amaldiçoada e alguns espíritos amaldiçoados menores em itens. Possuir treinamento em ferramentas de canalizador permite criar itens especiais do tipo Espiritual; não há um limite de quantos itens espirituais podem ser criado",
//             espaços: 1,
//             custo: 0,
//         },
//         {
//             nome: "Kit de Ferramentas de Entalhador",
//             descrição: "O kit de ferramentas de entalhador junta instrumentos e utensílios utilizados na arte de se entalhar e encravar, a qual quando unida a energia amaldiçoada permite criar amuletos e talismãs. Possuir treinamento em ferramentas de entalhador permite criar itens especiais do tipo Talismã; não há um limite de quantos talismãs podem ser criados.",
//             espaços: 1,
//             custo: 0,
//         },
//         {
//             nome: "Chaveiro Canalizador",
//             descrição: "Um chaveiro que canaliza energia amaldiçoada, refinando-a e dificultando resistir. Um personagem com o chaveiro canalizador tem a sua CD Amaldiçoada aumentada em 1.",
//             espaços: 1,
//             custo: 1,
//         },
//     ],
//     descrição: {
//         aparência: "\t\t\tÉ branco, com pele de tom quente. Tem olhos rosa e cabelos prateados, que mudam de cor conforme a cor infundida. Usa uma camiseta inteira preenchida por uma estampa de galáxia, com uma camisa branca de manga curta por cima, desabotoada. Usa uma espécie de xale/manto curto verde por cima dos ombros, mais comprido do lado esquerdo. Seus antebraços são cobertos por faixas brancas, como gaze, com diversas manchas coloridas de tinta. Usa uma calça jogger preta com detalhes fluidos coloridos e tênis de skatista preto e branco.\n(Imagem meramente ilustrativa, temporária)",
//         imagens: {
//             perfil: "/nada.png",
//             adicionais: ["/nada.png", "/nada.png"]
//         },
//         personalidade: "\t\t\tteste 1",
//         passado: "\t\t\tKiaro nasceu em Caicó, no Rio Grande do Norte, sua mãe, Lúcia, era cozinheira e garçonete em um pequeno restaurante. Ela o teve com um turista italiano, Carlo, pelo qual se apaixonou. O \"relacionamento\" durou pouco, ele estava só para as férias, e antes mesmo que Kiaro nascesse, ele foi embora de volta para a Itália. Lúcia ficou desolada, e acabou mergulhando no uso de álcool e depois drogas."
//                         + "\n\t\t\tPor isso, Kiaro não teve uma boa infância, sua mãe não só não tinha muitas condições financeiras, como vivia cada vez mais entorpecida. A única coisa que trazia um pouco de cor, literalmente, à sua vida nessa época eram alguns livros de colorir, que ele vez ou outra ganhava de presente do dono de uma banca perto de sua casa. Eram a coisa que o garoto mais adorava, passava todo o tempo que podia os colorindo, e quando terminava, voltava ao começo e coloria de novo, por cima, experimentando novas combinações de cores."
//                         + "\n\t\t\tQuando ele tinha 7 anos, Lúcia perdeu a guarda do filho. Foi julgada incapaz de cuidar dele, com seu vício em álcool e drogas e por estar desempregada há algum tempo. Kiaro passou alguns meses num orfanato, mas logo foi adotado por uma família em Salvador. Sua vida na nova família foi muito boa, comparada à que vivia antes. Passou a estudar em uma escola particular e foi matriculado em uma escola de artes, onde desenvolveu ainda mais sua paixão por desenho e pintura. Foi também quando ele descobriu uma nova paixão, começou a passar horas nas bibliotecas da escola e da cidade explorando livros de geografia, história e arquitetura, admirando a beleza das mais variadas partes do mundo, tanto naturais quanto feitas pela humanidade."
//                         + "\n\t\t\tNessa mesma época, porém, o Jujutsu se tornou mundial e conhecido. E Lúcia não havia aceitado a adoção tranquilamente, ela ficou enfurecida. Haviam \"roubado\" o filho dela. Ela passou anos nutrindo rancor da família adotiva de Kiaro, praguejando e lhes desejando o mal. Eventualmente, facilitado pela desnutrição e situação de rua, Lúcia sucumbiu a uma overdose, e acabou dando origem a uma maldição, um Espírito Amaldiçoado Vingativo. Foi aí que a vida feliz de Kiaro, nos últimos anos, chegou ao fim."
//                         + "\n\t\t\tO espírito vingativo apareceu em sua casa à noite, enquanto estavam tendo um jantar em família, e assassinou seus pais adotivos. O espírito não atacou Kiaro, ele era seu filho afinal, e continuou no local, tentando interagir com o garoto. Balbuciava coisas como \"Meu filho... eu voltei pra você... vem comigo\", um evento realmente traumatizante. Apesar de não ter sido atacado, a experiência traumática e a exposição à maldição fizeram com que ele despertasse sua Técnica Amaldiçoada. Após algum tempo, com o menino em choque, Feiticeiros Jujutsu chegaram ao local e exorcizaram a maldição. Como Kiaro não tinha para quem ou onde voltar e tinha acabado de despertar uma técnica, foi recrutado pra Escola Jujutsu de Salvador. Mas não antes de receber tratamento psicológico adequado."
//                         ,
//         domínio_inato: "\t\t\tUm chão plano, levemente maleável e perfeitamente branco, se estendendo sem limites, como uma tela em branco infinita. O céu, visível em todas as direções além do chão, é como um fluxo psicodélico de todas as cores, belo e caótico, se misturando e separando constantemente, formando padrões e imagens incompreensíveis. As cores não parecem tinta nem luz, e sim uma mistura impossível das duas, um fluido com forma mas sem volume, como uma nebulosa em rápida expansão, mas que nunca cresce. Um delírio abstrato repleto de possibilidades.",
//         outros:
//             "Detalhes/Curiosidades:"
//             + "\n\t\t\t- Kiaro não tem uma cor favorita, mas dá uma atenção especial ao Rosa por uma cor não natural e por ser raro ver homens usando essa cor"
//             + "\n\t\t\t- A mãe de Kiaro deu a ele esse nome porque sempre ouvia o pai dele dizendo, no meio das frases, a palavra \"chiaro\", que significa \"claro\" em italiano. Ela não sabia o significado nem a escrita, mas achava que soava bonito, então escolheu como nome do filho, depois que o pai já havia ido embora."
//         ,
//     }
// }


// //Hardcoded por enquanto (TO-DO)
// export const feiticos_futuros:Feitiço[] = [
//     {
//         nome: "Dispersão Celeste",
//         nível: 1,
//         custo: 2,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Azul",
//             conjuração: "Ação Comum",
//             alcance: "12m",
//             alvo: undefined,
//             requisitos: ["Médio, +4PE/+2d | Ter a cor Azul infundida",]
//         },
//         descrição: {
//             mecânica: "\t\t\tVocê emite sua Energia Amaldiçoada com mesmo comprimento de onda da luz azul, fazendo com que ela seja espalhada pela atmosfera e atinja uma área alvo. Escolha um ponto no alcance, seres a até 4,5m do ponto escolhido devem fazer um Teste de Resistência de Reflexos, sofrendo 4d8 de dano Energético se falharem ou metade disso, caso contrário.",
//             narrativa: "\t\t\tA dispersão de Rayleigh é a dispersão da luz ou qualquer outra radiação eletromagnética por partículas muito menores que o comprimento de onda dos fótons dispersados. Ocorre quando a luz viaja por sólidos e líquidos transparentes, mas se observa com maior frequência nos gases. A dispersão de Rayleigh da luz solar na atmosfera é a principal razão pela qual o céu é azul."
//         },
//         observações: ["(2d) (+2d req.)"]
//     },
//     {
//         nome: "Hora Dourada",
//         nível: 1,
//         custo: 2,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Laranja",
//             conjuração: "Ação Bônus",
//             alvo: "Próprio",
//             requisitos: ["Médio, +4PE/+2d | Ter a cor Laranja infundida",]
//         },
//         descrição: {
//             mecânica: "\t\t\tEssa é a hora perfeita para produzir sua obra-prima. Até o fim do seu próximo turno, todos os Feitiços que você conjurar (exceto este) são aprimorados, potencializando o efeito em o equivalente a +4 PE / +2d e recebendo uma melhoria de ritual. Só pode ser usado uma vez por cena, e até duas vezes por dia",
//             narrativa:  "\t\t\tA golden hour é o período do dia logo após o nascer do sol ou pouco antes do pôr do sol, quando a luz natural fica mais suave, difusa e 'dourada', e é muito valorizada para fotografias, vídeos e pinturas por proporcionar belas imagens."
//                         + "\n\t\t\tOcorre porque, com o Sol no horizonte, a luz atravessa mais atmosfera, perdendo mais os tons azulados e sobrando os tons de amarelo, laranja e vermelho."
//         },
//         observações: [
//             "(2d) (+2d req.)",
//             "Nem tem dado sla, foi por vibes"
//         ]
//     },
//     {
//         nome: "Nirvana",
//         nível: 2,
//         custo: 4,
//         tipo: "Ativo",
//         caracteristicas: {
//             cor: "Laranja",
//             conjuração: "Ação Padrão",
//             alvo: "Próprio/Uma Criatura",
//             alcance: "Toque",
//             duração: "Sustentada",
//             requisitos: [
//                 "Médio, +4PE/+2d | Ter a cor Laranja infundida",
//                 "Médio, +4PE/+2d | Passar num TR de Vontade"
//             ]
//         },
//         descrição: {
//             mecânica: "\t\t\tVocê alcança a iluminação, se libertando dos sofrimentos e se desvinculando da influência do mundo externo."
//                         + "\n\t\t\tSe passar num Teste de Resistência de Vontade (DT 10 + 2 por condição fraca e + 5 por condição média), você se livra de todas as condições negativas fracas e médias aplicáveis sob as quais estiver. Além disso, enquanto sustentar o Feitiço, você se torna imune a quaisquer efeitos negativos que venham de mais de 9m de distância."
//                         + "\n\t\t\tVocê pode, em vez disso, levar outra pessoa/criatura à iluminação ao tocá-la, tendo-a como alvo desses efeitos. Em ambos os casos, o efeito se encerra se a pessoa iluminada sofrer dano.",
//             narrativa:  "\t\t\tNo Budismo, o laranja é a cor da iluminação, o mais alto estado de perfeição, o despertar cognitivo e espiritual."
//                         + "\n\t\t\tO nirvana é um estado de quietude perfeita, liberdade, maior felicidade, bem como a libertação do apego e do sofrimento mundano, alcançado por meio da renúncia ao mundo externo."
//                         + "\n\t\t\tApesar de não serem a mesma coisa, a iluminação e o nirvana são inseparáveis: sem o despertar não há extinção duradoura das aflições."
//         },
//         observações: [
//             "(2d) (+2d req.) (+2d req.)",
//             "Vibes"
//         ]
//     },
//     {
//         nome: "Renascer das Cinzas",
//         nível: 2,
//         custo: 4,
//         tipo: "Passivo",
//         caracteristicas: {
//             cor: "Laranja",
//             requisitos: []
//         },
//         descrição: {
//             mecânica: "\t\t\tNa primeira vez que morrer (morrer, não chegar a 0 de vida), seu corpo entra em combustão e é destruído, causando 9d12 de dano Queimante em inimigos adjacentes, ou metade disso em um sucesso num TR de Reflexos. Ao fim da cena, você renasce das cinzas como uma fênix, voltando a como estava antes de cair a 0 de vida, porém com 1 de vida e 0 de PE."
//             + "\n\t\t\tApós isso, você perde permanentemente este Feitiço e a capacidade de ver (se torna cinza) e infundir a cor Laranja, e por consequência de usá-la em sua Técnica e de usar quaisquer Feitiços Laranjas. Além disso, quando renascer, você se torna permanentemente vulnerável a dano Queimante. Você contiunua permanentemente com a redução de PE máximos deste Feitiço.",
//             narrativa: "\t\t\tA fênix é um pássaro da mitologia grega que, quando morria, entrava em auto-combustão e, passado algum tempo, ressurgia das próprias cinzas."
//         },
//         observações: [
//             "Esse Feitiço é um Voto Próprio Extremo",
//             "(5d / 9m / 24m) (-24m / -6m = +4d)",
//             "Considerei o dano e a ressurreição separados pq o Voto já 'cobre' a ressurreição",
//         ]
//     },

//     // {
//     //     nome: "Nome",
//     //     nível: 1,
//     //     custo: 2,
//     //     tipo: "Ativo",
//     //     caracteristicas: {
//     //         cor: "Cor",
//     //         conjuração: "Ação Comum",
//     //         alcance: "6m",
//     //         alvo: "Uma Criatura",
//     //         duracao: "",
//     //         requisitos: ["Médio, +4PE/+2d | Ter a cor Vermelho infundida",]
//     //     },
//     //     descrição: {
//     //         mecânica: "\t\t\t",
//     //         narrativa: "\t\t\t"
//     //     },
//     //     observações: ["(2d) (+2d req.)"]
//     // },
// ]