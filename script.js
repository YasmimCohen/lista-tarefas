function adicionar() {
  let input = document.getElementById("tarefa")
  let texto = input.value

  if (texto === "") {
    alert("Digite uma tarefa!")
    return
  }

  let lista = document.getElementById("lista")
  let li = document.createElement("li")

  li.innerText = texto

  // riscar quando clicar
  li.onclick = function() {
    li.style.textDecoration = "line-through"
  }

  // remover com duplo clique
  li.ondblclick = function() {
    lista.removeChild(li)
  }

  lista.appendChild(li)
  input.value = ""
}