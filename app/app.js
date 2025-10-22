const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }));

app.post('/admin/usuarios', (req, res) => {
  const data = req.body;
  console.log(data);  
  res.send('Nome: '+ data.nome + 'data: ' + data.data + 'cpf: ' + data.cpf + 'e-mail: ' + data['e-mail '] + 'senha: ' + data.senha + 'confirmar senha: ' + data['confirmar senha '])
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
