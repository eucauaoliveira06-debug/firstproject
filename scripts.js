/* LOGICA DE PROGRAMAÇÃO
-Falar a lingua do computador
ALGORITIMO 
-Receita do bolo , passo a passo na sequência certa .


JavaScript
- Variaveis : é pedacinho de memoria do computador que vc pode armazenar alguma coisa .

- Funçoes : pedacinho de codigo que , so executa quando eu chamo .

- como se comunicar com o HTML
   Manipular a DOM

[x] saber quando o botao for clicado 
[x] pegar texto que usuario digitou
[x] Mando para o servidor traduzir 
[x] receber a resposta do servidor (traducao)
[x] colocar o texto na tela 
[x] escolher o idioma


  Fase 2
    [x] Saber quando o botão de microfone foi clicado 
    [ ] IA - Detectar a voz e pegar a transcricao
    [ ] Traduzir o que foi falado    
        

toda vez que chamar uma "class" tem 
que colocar o ponto (.)

querrySelector - procurar alguem no HTML .
Value = valor - o texto que tem nele

padra= https://api.mymemory.translated.net/get?q=
traduzir = Hello World!
idioma = &langpair=en|it

fetch / ferramenta do JS para entrar em contato com o servidor.
await (espere) / async (await & async)
json (formato mais amigavel)

*/


// pegando o texto dentro do textArea.
let inputTexto = document.querySelector(".input-texto")

let traducaoTexto = document.querySelector(".traducao")

let idioma = document.querySelector(".idioma")


async function traduzir() {

    //endereço do servidor com o texto que eu quero traduzir 
    let endereco = "https://api.mymemory.translated.net/get?q="
        + inputTexto.value
        + "&langpair=pt-BR|" + idioma.value


    //resposta do servidor 

    let resposta = await fetch(endereco)

    // converto a resposta pra um formato mais amigavel 

    let dados = await resposta.json()


    traducaoTexto.textContent = dados.responseData.translatedText
    console.log(dados)
}

function ouvirVoz() {

    //transcricao de audio//

    let voz = window.webkitSpeechRecognition

    let reconhecimentoVoz = new voz()

    reconhecimentoVoz.lang = "pt-BR"

    reconhecimentoVoz.onresult = (evento) => {

        let textoTranscricao = evento.results[0][0].transcript



        inputTexto.textContent = textoTranscricao

        traduzir()

    }

    reconhecimentoVoz.start()
}
