const inputName = document.querySelector('.nomeInput') as HTMLInputElement || null
const inputValor = document.querySelector('.valorInput') as HTMLInputElement || null
const btnRegistrar = document.querySelector('.btnRegistrar')
const boxRegistro = document.querySelector('.boxRegistro')
const total = document.getElementById('total')
const saida = document.getElementById('saida')
const receita = document.getElementById('receita')

interface despesa {
  id: number
  name: string
  valor: number
}

let id : number = 1
let saidaCont : number = 0
let receitaCont : number = 0
let totalCont : number = 0

let saldo: despesa[] = []

function atualizarValores(){
  saidaCont = 0
  receitaCont = 0
  totalCont = 0

  saldo.forEach(element => {
    if(element.valor < 0){
      saidaCont -= element.valor
    } else {
      receitaCont += element.valor
    }
  });

  totalCont = receitaCont - saidaCont

  if(saida && receita && total){
    saida.textContent = String(saidaCont)
    receita.textContent = String(receitaCont)
    total.textContent = String(totalCont)
  }

  if(totalCont <= 0 && total){
    total.style.color = 'red'
  } else if(totalCont > 0 && total) {
    total.style.color = 'green'
  }
}

function pegarValores(){
  const valorName : String = inputName?.value
  const valorPreco : number = inputValor?.valueAsNumber

  const valores = {
    id: id,
    name: valorName.trim(),
    valor: valorPreco
  }

  return valores
}

function boxDespesa(id : number ,nome : string, valor : number){
  const newDespesa = document.createElement('div')
  newDespesa.classList.add('contRegistro')
  newDespesa.dataset.id = String(id)

  newDespesa.innerHTML = 
  `
    <h3></h3>
    <span class="spanRegistro">
      RS<span class="${valor > 0 ? "receita" : "saida"}">${valor}</span>
      <button class="btnRemover">
        <i class="bi bi-x-lg"></i>
      </button>
    </span>
  `

  const h3Name = newDespesa.querySelector('h3') as HTMLHeadingElement | null

  if(h3Name){
    h3Name.textContent = nome
  }

  return newDespesa
}

function registrar(){
  const valores = pegarValores()

  if(valores?.valor == 0 || valores?.name == "" || !Number(valores.valor)){
    return
  }

  saldo.push(valores)
  id++

  const box = boxDespesa(valores.id ,valores.name, valores.valor)

  boxRegistro?.appendChild(box)

  atualizarValores()
}

function remover(event : Event){
  const btn = (event.target as Element | null)?.closest('.btnRemover')

  if(!btn) return

  const box = btn.closest('.contRegistro')

  const idRemove : Number = Number(box?.getAttribute('data-id')) 

  saldo = saldo.filter((el) => el.id != idRemove)

  box?.remove()

  atualizarValores()
}

btnRegistrar?.addEventListener('click', registrar)
boxRegistro?.addEventListener('click', (e) => remover(e))

atualizarValores()