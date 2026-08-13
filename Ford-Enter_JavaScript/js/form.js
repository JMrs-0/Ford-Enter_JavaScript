
//class contato

class contato {

    constructor(nome, email, telefone, tipoContato, mensagem){
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.tipoContato = tipoContato;
        this.mensagem = mensagem;
    }
}

function Post(form) {

  // captura os dados do formulário e cria o objeto contato
  let data = new contato(form.elements.namedItem("Nome").value,
            form.elements.namedItem("email").value,
            form.elements.namedItem("telefone").value,
            form.elements.namedItem("tipodecontato").value,
            form.elements.namedItem("texto").value);

  // aqui os dados capturados estão prontos para uma futura integração
  // com o sistema da companhia (ex.: envio via fetch/AJAX para uma API)
  console.log(data);

  Enviar(data);

  form.reset();

  return false;
}

function Enviar(data) {

    if (data.nome != "") {
        alert('Obrigado sr(a) ' + data.nome + ' os seus dados foram encaminhados com sucesso');
    }

}
