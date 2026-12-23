const formulario = document.querySelector("#formulario")

const inputNomeInstrutor = document.querySelector("#nome-instrutor")

const inputNomeCurso = document.querySelector("#nome-curso")
const inputLocalCurso = document.querySelector("#local-curso")
const inputMunicipioCurso = document.querySelector('#municipio')
    
const inputTurma = document.querySelector("#turma")
const inputCodigo = document.querySelector("#codigo")
const inputTotalAlunos = document.querySelector("#total-alunos")
const inputTurno = document.querySelector("#turno")
const inputCargaHorariaDiaria = document.querySelector("#carga-horaria-diaria")

const inputDataEmissao = document.querySelector("#data-emissao")
const inputPeriodoInicial = document.querySelector("#periodo-inicial")
const inputPeriodoFinal = document.querySelector("#periodo-final")

const spanCargaHorariaTotal = document.querySelector("#carga-horaria-total")

const linhaCabecalhoTabela = document.querySelector("#cabecalho-tabela")
const corpoTabela = document.querySelector("#corpo-tabela")

const btnGerarDocumento = document.querySelector("#btn-gerar-relatorio")

const loading = document.querySelector('#loading')

// const alunos = {
//   nome: 'ALANA RAFAELA PINHEIRO DA SILVA', 
//   'ALESSANDRO CAVALCANTE CORREA',
//   'ANA CAROLINE CARDOSO DE ALCANTARA',
//   'ANDRE NOGUEIRA RODRIGUES JUNIOR',
//   'ANDRESSA DOS SANTOS BRAGA', 
//   'ANGELO RAFAEL PINHEIRO DE MORAES', 
//   'AYSHA SILVA RODRIGUES', 
//   'CARLOS HENRIQUE NERI BRITO',
//   'CARLOS MANOEL MOTA PANTOJA', 
//   'DANILO RODRIGUES CARDOSO',
//   'DAVI SALOMAO MEDEIROS LEMOS', 
//   'DHENIFER DA COSTA BAIA',
//   'GEDEAO MOTA RODRIGUES', 
//   'HUGO TELES MARTINS', 
//   'ISABELE CRISTHINE ALEXANDRE SERRAO', 
//   'ISABELLY DA CONCEICAO DA SILVA VAZ',
//   'IUDY AUGUSTO DE OLIVEIRA LEITE', 
//   'JAQUELINE FERREIRA SANTOS', 
//   'JHENNIFER LARISSA COSTA MIRANDA', 
//   'JOICY LAIANE RAIOL PAES', 
//   'JULIA LETICIA PINHEIRO FARIAS',
//   'JULIANO DAVID DOS SANTOS PINTO', 
//   'LUCAS GABRIEL DOS SANTOS SOARES', 
//   'MARCICLEIDE FERREIRA SOUZA',
//   'MARIA EDUARDA DA COSTA FARIAS', 
//   'MATHEUS NUNES DOS SANTOS', 
//   'MAYARA RODRIGUES RIBEIRO', 
//   'SAFIRA SOUZA BELEM', 
//   'SAMILLY MARTINS SILVA', 
//   'VELBER RODRIGUES CARDOSO',
// }

let periodoInicial = "" 
let periodoFinal = ""
let periodo = "" // gerado a partir do periodo inicio e periodo fim

let cargaHorariaTotal = 0// calculado automaticamente

let diasDoPeriodo = [] // { diaMes: null, cargaHoraria: null, conteudo: null}

const horaMin = '07:00'
const horaMax = '16:00'

// const horarios = [
//   { texto: '07:00 às 07:50', valor: '07:00-07:50', disponivel: true },
//   { texto: '07:50 às 08:40', valor: '07:50-08:40', disponivel: true },
//   { texto: '08:40 às 09:30', valor: '08:40-09:30', disponivel: true },
//   { texto: 'Intervalo (09:30 às 09:45)', valor: '', disponivel: false },
//   { texto: '09:45 às 10:35', valor: '09:45-10:35', disponivel: true },
//   { texto: '10:35 às 11:25', valor: '10:35-11:25', disponivel: true },
//   { texto: '11:25 às 12:15', valor: '11:25-12:15', disponivel: true },
//   { texto: 'Almoço (12:15 às 13:15)', valor: '', disponivel: false },
//   { texto: '13:15 às 14:05', valor: '13:15-14:05', disponivel: true },
//   { texto: '14:05 às 14:55', valor: '14:05-14:55', disponivel: true },
//   { texto: 'Intervalo (14:55 às 15:10)', valor: '', disponivel: false },
//   { texto: '15:10 às 16:00', valor: '15:10-16:00', disponivel: true }
// ]

const horariosEntrada = [
  { texto: '07:00', valor: '07:00', disponivel: true },
  { texto: '07:50', valor: '07:50', disponivel: true },
  { texto: '08:40', valor: '08:40', disponivel: true },  
  { texto: '09:45', valor: '09:45', disponivel: true },
  { texto: '10:35', valor: '10:35', disponivel: true },
  { texto: '11:25', valor: '11:25', disponivel: true },  
  { texto: '13:15', valor: '13:15', disponivel: true },
  { texto: '14:05', valor: '14:05', disponivel: true },  
  { texto: '15:10', valor: '15:10', disponivel: true }
]

const horariosSaida = [
  { texto: '07:50', valor: '07:50', disponivel: true },
  { texto: '08:40', valor: '08:40', disponivel: true },
  { texto: '09:30', valor: '09:30', disponivel: true },  
  { texto: '10:35', valor: '10:35', disponivel: true },
  { texto: '11:25', valor: '11:25', disponivel: true },
  { texto: '12:15', valor: '12:15', disponivel: true },
  { texto: '14:05', valor: '14:05', disponivel: true },
  { texto: '14:55', valor: '14:55', disponivel: true }, 
  { texto: '16:00', valor: '16:00', disponivel: true }
]

const exibirLoading = () => {
    loading.classList.remove('d-none')
    loading.classList.add('d-flex')
}

const ocultarLoading = () => {
    loading.classList.remove('d-flex')
    loading.classList.add('d-none')
}

// const totalColunasCabecalhoTabela = linhaCabecalhoTabela.children.length // em desenvolvimento

// Validação Data: ñ vazio e data válida
const dataVazia = data => {
    if ((data.trim() == "")) {
        alert("Data Vazia")
        return true
    }
    return false
}   

const valorVazio = (valor, campo) => {
  
  if (!String(valor ?? '').trim()) {
    alert(`O campo ${campo.id} está vazio`);
    // campo.focus()
    return 
  }
  
  return valor;
}

const dataBrasileira = data => 
    new Date(data).toLocaleDateString('pt-BR')

const converterParaObjetoDate = data => {
    const [ano, mes, dia] = data.split('-').map(Number)

    // O mês no JavaScript começa em 0 (Janeiro = 0, Dezembro = 11)
    return new Date(ano, mes - 1, dia)   
}

const validacaoPeriodo = (dataInicial, dataFinal) => {
    const dataInicialObjeto = converterParaObjetoDate(dataInicial)
    const dataFinalObjeto = converterParaObjetoDate(dataFinal)

    if (dataInicialObjeto >= dataFinalObjeto) {
        alert("Período Inválido")
        return false
    }
    return true
}    

const calcularTotalDiasPeriodoIncluindoInicio = (dataInicial, dataFinal) => {
    const umDiaEmMilisegundos = 1000 * 60 * 60 * 24

    const totalDiasPeriodoIncluindoInicio = 
        Math.round(
            (dataFinal - dataInicial) / umDiaEmMilisegundos
        ) + 1

    return totalDiasPeriodoIncluindoInicio  
}

const gerarProximoDia = (data, quantidadeDiasDepois) => {
    const dataObjeto = new Date(data)

    dataObjeto.setDate(data.getDate() + quantidadeDiasDepois)

    return dataObjeto
}

const gerarDataDosDiasDoPeriodo = (somenteDataInicial, totalDiasPeriodo) => {
    const diasDoPeriodo = []

    for(let index = 0; index <=totalDiasPeriodo - 1; index++) {
        const diaPosterior = gerarProximoDia(somenteDataInicial, index)                   

        const ano = diaPosterior.getFullYear()

        const numeroDoMes = diaPosterior.getMonth() + 1
        const mes = diaPosterior
                        .toLocaleDateString('pt-BR', { month: 'short'})
                        .replace('.', '')

        const dia = diaPosterior.getDate()

        const nomeDiaDaSemana = diaPosterior
                                    .toLocaleDateString('pt-BR', { weekday: 'short'})
                                    .replace('.', '')                                  

        diasDoPeriodo.push({ano, mes, dia, nomeDiaDaSemana, numeroDoMes})
    }    

    return diasDoPeriodo
}

const criarElemento = ( {nomeElemento, conteudo = '', atributos = [], filhos = []} = {} ) => {

    if (!nomeElemento) {
        return false
    }
    
    const elemento = document.createElement(nomeElemento)
    elemento.textContent = conteudo

    atributos.forEach(({ chave, valor }) => {
        if (chave) {
            elemento.setAttribute(chave, valor ?? '')
        }
    });

    elemento.append(...filhos)

    return elemento
}

const criarOptionsSelect = (horarios, horarioSelecionado = '', labelInicialOuFinal = '') => {                   
    const optionsSelectHora = []

    horarios.forEach((horario, index) => {

        if (horario.disponivel) {
            
            const atributoSelected = 
                    horario.valor.includes(horarioSelecionado)
                        ? {chave: 'selected', valor: ''}
                        : {chave: '', valor: ''}            
            
            const optionSelectHora = criarElemento({
                nomeElemento: 'option', 
                conteudo: horario.texto,                                      
                atributos:[
                    {chave: 'id', valor: `horario-option-${labelInicialOuFinal}-${index}`},                    
                    {chave: 'value', valor: horario.valor},
                    {chave: 'data-index', valor: index},
                    atributoSelected
                ]
            })
            optionsSelectHora.push(optionSelectHora)
        } 
    })
    return optionsSelectHora
}

inputPeriodoInicial.addEventListener("change", (e) => {
    periodoInicial = e.target.value // Formato AAAA-MM-DD

    if (!periodoInicial || !inputPeriodoFinal.value) {
        // alert('Data Vazia')
        return
    }

    inputPeriodoFinal.dispatchEvent(new Event('change'))
})

inputPeriodoFinal.addEventListener("change", (e) => {
    periodoFinal = e.target.value // Formato AAAA-MM-DD        
    
    const dataInicialVazia = dataVazia(periodoInicial)
    const dataFinalVazia = dataVazia(periodoFinal)

    if (dataInicialVazia || dataFinalVazia) {
        alert('Data Vazia')
        return
    }  
    
    const periodoValidado = validacaoPeriodo(periodoInicial, periodoFinal)

    if (!periodoValidado) {
        alert('Período Inválido')
        return
    }     

    const somenteDataInicial = converterParaObjetoDate(periodoInicial)
    const somenteDataFinal = converterParaObjetoDate(periodoFinal)          
    
    periodo = `${dataBrasileira(somenteDataInicial)} a ${dataBrasileira(somenteDataFinal)}`        

    const totalDiasPeriodo = 
        calcularTotalDiasPeriodoIncluindoInicio(somenteDataInicial, somenteDataFinal)

    const dadosDataDiasDoPeriodo = gerarDataDosDiasDoPeriodo(somenteDataInicial, totalDiasPeriodo)

    corpoTabela.replaceChildren()

    dadosDataDiasDoPeriodo.forEach( ({ ano, mes, dia, nomeDiaDaSemana, numeroDoMes }, index) => {
        const contador = index + 1

        let tagHoraEntrada = ''
        let horaEntrada = ''
        let numeroDoHorarioEntrada = 0

        let tagHoraSaida = ''                 
        let horaSaida = ''
        let numeroDoHorarioSaida = 0

        let cargaHorariaDiaria = 0

        let optionsSelectHoraEntrada = ''
        let optionsSelectHoraSaida = ''        
        
        const dadosDias = { 
            contadorDia: contador,
            diaMes: `${dia}/${numeroDoMes}`, 
            cargaHoraria: 0, 
            conteudo: '',                   
            pontosPositivos: 'Participacao da turma',                   
            pontosAMelhorar: 'Não há',                   
            observacoes: 'Não há',                   
        }
                // const inputTimeHoraEntrada = criarElemento({
                //     nomeElemento: 'input',                     
                //     atributos:[
                //         {chave: 'id', valor: `hora-entrada-${contador}`},
                //         {chave: 'class', valor: 'form-control'},
                //         {chave: 'type', valor: 'time'},
                //         {chave: 'min', valor: horaMin},
                //         {chave: 'max', valor: horaMax},
                //     ]
                // })

                // const inputTimeHoraSaida = criarElemento({
                //     nomeElemento: 'input',                      
                //     atributos:[
                //         {chave: 'id', valor: `hora-saida-${contador}`},
                //         {chave: 'class', valor: 'form-control'},
                //         {chave: 'type', valor: 'time'},
                //         {chave: 'min', valor: horaMin},
                //         {chave: 'max', valor: horaMax},
                //     ]
                // })

            optionsSelectHoraEntrada = criarOptionsSelect(horariosEntrada, '13:15','entrada')
            optionsSelectHoraSaida = criarOptionsSelect(horariosSaida, '16:00', 'saida')

            if (nomeDiaDaSemana === 'seg' || nomeDiaDaSemana === 'ter') {
                optionsSelectHoraEntrada = criarOptionsSelect(horariosEntrada, '13:15','entrada')
                optionsSelectHoraSaida = criarOptionsSelect(horariosSaida, '16:00', 'saida')
            }
                
            if (nomeDiaDaSemana === 'qua') {
                optionsSelectHoraEntrada = criarOptionsSelect(horariosEntrada, '13:15','entrada')                   
                optionsSelectHoraSaida = criarOptionsSelect(horariosSaida, '14:55', 'saida')
            }    
                    
            if (nomeDiaDaSemana === 'sex') {
                optionsSelectHoraEntrada = criarOptionsSelect(horariosEntrada, '11:25','entrada')
                optionsSelectHoraSaida = criarOptionsSelect(horariosSaida, '16:00', 'saida')
            }              

            const selectHoraEntrada = criarElemento({
                nomeElemento: 'select',                     
                atributos:[
                    {chave: 'id', valor: `hora-entrada-${contador}`},
                    {chave: 'class', valor: 'form-select'},
                    {chave: 'aria-label', valor: 'Selecione um horário'},
                    {chave: 'data-contador', valor: contador}
                ],
                filhos: optionsSelectHoraEntrada
            })

            const selectHoraSaida = criarElemento({
                nomeElemento: 'select',                      
                atributos:[
                    {chave: 'id', valor: `hora-saida-${contador}`},
                    {chave: 'class', valor: 'form-select'},
                    {chave: 'aria-label', valor: 'Selecione um horário'},
                    {chave: 'data-contador', valor: contador}
                ],
                filhos: optionsSelectHoraSaida
            })

            const checkboxTd = criarElemento({
                nomeElemento: 'input', 
                conteudo: contador,
                atributos: [
                    {chave: 'id', valor: `check-box-linha-${contador}`},
                    {chave: 'class', valor: 'form-check-input'},
                    {chave: 'class', valor: 'ms-2'},
                    {chave: 'type', valor: 'checkbox'},
                    {chave: 'checked', valor: ''},
                    {chave: 'data-contador', valor: contador}
                ]
            })
        
            const inputConteudo = criarElemento({
                nomeElemento: 'input',
                atributos: [
                    {chave: 'id', valor: `coluna-input-conteudo-${contador}`},
                    {chave: 'name', valor: `input-conteudo-dia`},
                    {chave: 'class', valor: 'form-control'},
                    {chave: 'required', valor: ''},
                    {chave: 'data-contador', valor: contador}
                ]
            })

            const tdIndex = criarElemento({nomeElemento: 'td', conteudo: contador, filhos: [checkboxTd]})
            const tdDiaEMes = criarElemento({nomeElemento: 'td', conteudo: `${dia}/${mes}`})
            const tdDiaDaSemana = criarElemento({nomeElemento: 'td', conteudo: nomeDiaDaSemana})
            const tdCargaHoraria = criarElemento({
                nomeElemento: 'td',                      
                atributos:[
                    {chave: 'id', valor: `coluna-carga-horaria-${contador}`},
                    {chave: 'data-contador', valor: contador}
                ]
            })
            const tdHoraEntrada = criarElemento({
                nomeElemento: 'td',
                // filhos: inputTimeHoraEntrada
                filhos: [selectHoraEntrada]
            })
            const tdHoraSaida = criarElemento({
                nomeElemento: 'td',
                // filhos: inputTimeHoraSaida
                filhos: [selectHoraSaida]
            })

            const tdConteudo = criarElemento({
                nomeElemento: 'td',
                filhos: [inputConteudo]
            })

            const tr = criarElemento({
                nomeElemento: 'tr',
                atributos: [
                    {chave: 'id', valor: `linha-${contador}`},
                    {chave: 'data-contador', valor: contador}
                ],
                filhos: [
                    tdIndex, 
                    tdDiaEMes, 
                    tdDiaDaSemana, 
                    tdCargaHoraria, 
                    tdHoraEntrada, 
                    tdHoraSaida,
                    tdConteudo
                ]
            })

            corpoTabela.append(tr)

            // desmarcar checkbox
            if (['qui', 'sáb', 'dom'].includes(nomeDiaDaSemana)) {
                checkboxTd.checked = false
            }

            if (['sáb', 'dom'].includes(nomeDiaDaSemana)) {
                tr.classList.add('theme-secondary')
                selectHoraEntrada.disabled = true
                selectHoraSaida.disabled = true
                checkboxTd.disabled = true
                inputConteudo.disabled = true
            }

            if (!checkboxTd.checked) {
                selectHoraEntrada.disabled = true
                selectHoraSaida.disabled = true
                inputConteudo.disabled = true
            }
            
            const atualizarCargaHoraria = () => { 
                // Carga Horária Diária                               
                numeroDoHorarioEntrada = Number(selectHoraEntrada.selectedOptions[0].dataset.index)
                numeroDoHorarioSaida = Number(selectHoraSaida.selectedOptions[0].dataset.index)
                                    
                const horariosInvalidosValidos = numeroDoHorarioEntrada > numeroDoHorarioSaida

                if (horariosInvalidosValidos) {
                    alert('Intervalo Inválido')
                    return 
                }

                cargaHorariaDiaria = (numeroDoHorarioSaida - numeroDoHorarioEntrada) + 1

                const textoCargaHorariaDiaria = `${cargaHorariaDiaria} ${cargaHorariaDiaria === 1 ? 'Hora' : 'Horas' }`    
                    
                tdCargaHoraria.textContent = textoCargaHorariaDiaria

                // Carga Horária Total

                // insere a cargaHoraria calculada no atributo do objeto
                dadosDias.cargaHoraria = cargaHorariaDiaria 

                // Localizar no array
                const indexDoDiaNoArray = diasDoPeriodo.findIndex(objetoDia => objetoDia.contadorDia === dadosDias.contadorDia)
                const existeODiaNoArray = indexDoDiaNoArray !== -1
                
                if (checkboxTd.checked && existeODiaNoArray) {                    
                    // Atualizar objeto do array
                    diasDoPeriodo[indexDoDiaNoArray].cargaHoraria = dadosDias.cargaHoraria
                } else if (checkboxTd.checked && !existeODiaNoArray) {
                    // Incluir no Array
                    diasDoPeriodo.push(dadosDias)                   
                } else if (!checkboxTd.checked && existeODiaNoArray) {
                    // Excluir do Array
                    diasDoPeriodo.splice(indexDoDiaNoArray, 1)
                }                   
                
                // Manter a ordem cronológica
                diasDoPeriodo.sort((a, b) => a.contadorDia - b.contadorDia)

                cargaHorariaTotal = diasDoPeriodo.reduce( 
                        (acc, objetoDia) => acc + objetoDia.cargaHoraria
                ,0)                     

                spanCargaHorariaTotal.textContent = 
                    `${cargaHorariaTotal} ${cargaHorariaTotal === 1 ? 'hora' : 'horas'}`

                // adicionar ou remover a obrigatoriedade do input Conteudo com base na marcação do input
                selectHoraEntrada.disabled = !checkboxTd.checked
                selectHoraSaida.disabled = !checkboxTd.checked
                inputConteudo.disabled = !checkboxTd.checked
                inputConteudo.required = checkboxTd.checked                  
            } 

            atualizarCargaHoraria()                   

            selectHoraEntrada.addEventListener('change', atualizarCargaHoraria)
            selectHoraSaida.addEventListener('change', atualizarCargaHoraria)

            checkboxTd.addEventListener('change', atualizarCargaHoraria)




                // selectHoraEntrada.addEventListe ner('change', e => {
                //     tagHoraEntrada = e.target
                //     horaEntrada = tagHoraEntrada.value    
                //     numeroDoHorarioEntrada = 
                //             Number(tagHoraEntrada.selectedOptions[0].dataset.index)                
                // })

                // selectHoraSaida.addEventListener('change', e => {   
                //     tagHoraSaida = e.target                 
                //     horaSaida = tagHoraSaida.value 
                //     numeroDoHorarioSaida = 
                //             Number(tagHoraSaida.selectedOptions[0].dataset.index)                

                //     cargaHorariaDiaria = (numeroDoHorarioSaida - numeroDoHorarioEntrada) + 1

                //     // const contadorTagHoraSaida = tagHoraSaida.dataset.contador
                //     // const tagCargaHorariaCorrespondente = tagHoraSaida
                //     //                                         .closest('tr')
                //     //                                         .querySelector(`#coluna-carga-horaria-${contadorTagHoraSaida}`)
                //     // tagCargaHorariaCorrespondente.textContent = cargaHorariaDiaria                                       

                //     tdCargaHoraria.textContent = `${cargaHorariaDiaria} Horas`
                // })                
        })                            
})

// Automatizar somente as colunas de uma tabela específica dentro do doc
const automatizarColunasDias = (zip, diasDoPeriodo) => {

    const namespace =
        'http://schemas.openxmlformats.org/wordprocessingml/2006/main'

    // Obter o XML interno do documento
    const xmlOriginal = zip.file('word/document.xml').asText()

    const xml = new DOMParser().parseFromString(
        xmlOriginal,
        'application/xml'
    )

    // Obter todas as tabelas do documento
    const tabelas = xml.getElementsByTagNameNS(namespace, 'tbl')

    // Segunda tabela: Registro de Frequência
    const tabela = tabelas[1]

    if (!tabela || diasDoPeriodo.length === 0) {
        throw new Error('Tabela de frequência ou dias não encontrados')
    }

    // Obter as linhas da tabela
    const linhas = Array.from(
        tabela.getElementsByTagNameNS(namespace, 'tr')
    )

    // Obter as células de uma linha
    const obterCelulas = linha => Array.from(linha.children)
        .filter(elemento => elemento.localName === 'tc')

    // Verificar a estrutura da tabela
    if (linhas.some(linha => obterCelulas(linha).length !== 4)) {
        throw new Error('Estrutura da tabela de frequência inválida')
    }

    // Obter a grade de colunas
    const gradeTabela = tabela
        .getElementsByTagNameNS(namespace, 'tblGrid')[0]

    const colunas = Array.from(gradeTabela.children)
        .filter(elemento => elemento.localName === 'gridCol')

    // Larguras das colunas fixas
    const larguraNumero = Number(
        colunas[0].getAttributeNS(namespace, 'w')
    )

    const larguraNome = Number(
        colunas[1].getAttributeNS(namespace, 'w')
    )

    const larguraFaltas = Number(
        colunas[3].getAttributeNS(namespace, 'w')
    )

    // Largura disponível na página em paisagem
    const larguraTotalTabela = 15080

    // Espaço disponível para todas as datas
    const larguraDisponivel =
        larguraTotalTabela -
        larguraNumero -
        larguraNome -
        larguraFaltas

    // Largura individual de cada coluna de data
    const larguraColunaDia = Math.floor(
        larguraDisponivel / diasDoPeriodo.length
    )

    // Percorrer todas as linhas
    linhas.forEach((linha, indexLinha) => {

        const celulas = obterCelulas(linha)

        const celulaModelo = celulas[2]
        const celulaTotalFaltas = celulas[3]

        // Criar uma célula para cada dia
        diasDoPeriodo.forEach(dia => {

            // Copiar a célula modelo
            const novaCelula = celulaModelo.cloneNode(true)

            // Alterar somente o cabeçalho das datas
            if (indexLinha === 0) {

                const textos = Array.from(
                    novaCelula.getElementsByTagNameNS(namespace, 't')
                )

                if (textos.length === 0) {
                    throw new Error('Célula de data sem texto')
                }

                textos[0].textContent = dia.diaMes

                // Remover fragmentos da variável original
                textos.slice(1).forEach(texto => {
                    texto.textContent = ''
                })
            }

            // Ajustar a largura da célula
            const larguraCelula = novaCelula
                .getElementsByTagNameNS(namespace, 'tcW')[0]

            if (larguraCelula) {

                larguraCelula.setAttributeNS(
                    namespace,
                    'w:w',
                    larguraColunaDia
                )

                larguraCelula.setAttributeNS(
                    namespace,
                    'w:type',
                    'dxa'
                )
            }

            // Inserir a célula antes do total de faltas
            linha.insertBefore(
                novaCelula,
                celulaTotalFaltas
            )
        })

        // Remover a célula modelo original
        celulaModelo.remove()
    })

    // Atualizar a grade de colunas do Word
    const colunaModelo = colunas[2]
    const colunaFaltas = colunas[3]

    diasDoPeriodo.forEach(() => {

        const novaColuna = colunaModelo.cloneNode(true)

        novaColuna.setAttributeNS(
            namespace,
            'w:w',
            larguraColunaDia
        )

        gradeTabela.insertBefore(
            novaColuna,
            colunaFaltas
        )
    })

    // Remover a coluna modelo original
    colunaModelo.remove()

    // Atualizar a largura total da tabela
    const larguraTabela = tabela
        .getElementsByTagNameNS(namespace, 'tblW')[0]

    if (larguraTabela) {

        larguraTabela.setAttributeNS(
            namespace,
            'w:w',
            larguraTotalTabela
        )

        larguraTabela.setAttributeNS(
            namespace,
            'w:type',
            'dxa'
        )
    }

    // Converter o XML novamente em texto
    const novoXml = new XMLSerializer().serializeToString(xml)

    // Atualizar o documento Word
    zip.file('word/document.xml', novoXml)

    return zip
}

formulario.addEventListener('submit', e => {    
    e.preventDefault()    

    // const nomeInstrutor = valorVazio(inputNomeInstrutor.value, inputNomeInstrutor)
    // const nomeCurso = valorVazio(inputNomeCurso.value, inputNomeCurso)
    // const localCurso = valorVazio(inputLocalCurso.value, inputLocalCurso)
    // const municipio = valorVazio(inputMunicipioCurso.value, inputMunicipioCurso)

    // const turma = valorVazio(inputTurma.value, inputTurma)
    // const codigo = inputCodigo.value  // vazio
    // const totalAlunos = valorVazio(inputTotalAlunos.value, inputTotalAlunos)
    // const turno = valorVazio(inputTurno.value, inputTurno)
    // const cargaHorariaDiaria = valorVazio(inputCargaHorariaDiaria.value, inputCargaHorariaDiaria)

    const nomeInstrutor = inputNomeInstrutor.value
    const nomeCurso = inputNomeCurso.value
    const localCurso = inputLocalCurso.value
    const municipio = inputMunicipioCurso.value

    const turma = inputTurma.value
    const codigo = inputCodigo.value  // vazio
    const totalAlunos = inputTotalAlunos.value
    const turno = inputTurno.value
    const cargaHorariaDiaria = inputCargaHorariaDiaria.value

    const dataEmissao = dataBrasileira(
        converterParaObjetoDate(inputDataEmissao.value)
    )

    // incluir conteúdo no vetor de dias
    const inputsConteudoDoDia = Array.from(
        document.querySelectorAll('[name="input-conteudo-dia"]')
    )
    
    const conteudosDoDia = []

    for (const input of inputsConteudoDoDia) {
        if (input.disabled) continue

        if (String(input.value).trim() === '') {
            alert(`O input conteúdo ${input.dataset.contador} está vazio`)
            return
        }    
        conteudosDoDia.push(input)
    }     
    
    // diasDoPeriodo.forEach((dia, index) => {
    //     if (Number(dia.contadorDia) === conteudosDoDia[index].dataset.contador) {
    //         dia.conteudo = conteudosDoDia[index].value
    //     }        
    // })    

    diasDoPeriodo.forEach(dia => {
        const input = conteudosDoDia.find(
            input => Number(input.dataset.contador) === dia.contadorDia
        )

        if (input) dia.conteudo = input.value  
    })    

    // periodo 
    // const dadosDias = { 
    //         contadorDia: contador,
    //         diaMes: `${dia}/${numeroDoMes}`, 
    //         cargaHoraria: 0, 
    //         conteudo: '',                   
    //         pontosPositivos: 'Participacao da turma',                   
    //         pontosAMelhorar: 'Não há',                   
    //         observacoes: 'Não há',                   
    // }
    
    // cargaHorariaTotal
    
    console.log(
        nomeInstrutor, 
        nomeCurso, 
        localCurso, 
        municipio, 
        turma, 
        codigo, 
        totalAlunos, 
        turno, 
        cargaHorariaDiaria, 
        dataEmissao, 
        periodo, 
        diasDoPeriodo, 
        cargaHorariaTotal
    ) 

    exibirLoading()

    // Verificar se existem dias selecionados
if (diasDoPeriodo.length === 0) {
    alert('Nenhum dia de aula foi selecionado')
    return
}

// Organizar os dados que serão enviados ao Docxtemplater
const dadosDocumento = {
    nomeInstrutor,
    nomeCurso,
    localCurso,
    municipio,
    turma,
    codigo,
    totalAlunos,
    turno,
    cargaHorariaDiaria,
    dataEmissao,
    periodo,
    diasDoPeriodo: [...diasDoPeriodo].sort(
        (a, b) => a.contadorDia - b.contadorDia
    ),
    cargaHorariaTotal
}

// Carregar o documento modelo
fetch('./modelo_diario.docx')
    .then(response => {
        if (!response.ok) {
            throw new Error('Não foi possível carregar o documento modelo')
        }
        return response.arrayBuffer()
    })
    .then(conteudoArquivo => {
        // Carregar o documento Word com PizZip
        const zip = new PizZip(conteudoArquivo)

        // Automatizar as colunas da tabela de frequência
        automatizarColunasDias(zip, dadosDocumento.diasDoPeriodo)

        // Inicializar o Docxtemplater
        const doc = new window.docxtemplater(zip, {
            paragraphLoop: true,
            linebreaks: true,
            nullGetter: () => ''
        })

        // Substituir todas as variáveis do documento
        doc.render(dadosDocumento)

        // Gerar o documento Word
        const arquivoWord = doc.getZip().generate({
            type: 'blob',
            mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            compression: 'DEFLATE'
        })

        const dataAtual = new Date()
        const mesAtual = dataAtual.toLocaleDateString('pt-BR', {month: 'long'})

        const dataAnterior = new Date(dataAtual)
        dataAnterior.setDate(1)
        dataAnterior.setMonth(dataAnterior.getMonth() - 1)
        const mesAnterior = dataAnterior.toLocaleDateString('pt-BR', {month: 'long'})      

        // Definir o nome do arquivo
        const nomeArquivo = `${mesAtual} - ${mesAnterior} - Diário de Turmas Instrumentais de Prestação de Contas.docx`

        // Realizar o download
        saveAs(arquivoWord, nomeArquivo)
    })
    .catch(erro => {
        console.error('Erro ao gerar o documento:', erro)
        alert('Não foi possível gerar o documento Word')
    })
    .finally(() => ocultarLoading())
})

