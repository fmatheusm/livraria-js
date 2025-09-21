import express from 'express';
import connectDatabase from './config/dbConnect.js';

const connection = await connectDatabase();

connection.on('error', error => {
    console.log('Erro de conexão', error);
})

connection.once('open', () => {
    console.log('Conexão com o banco feita com sucesso');
})

const app = express();
app.use(express.json());

const livros = [
    {
        id: 1,
        titulo: 'Mistborn'
    },
    {
        id: 2,
        titulo: 'O nome do vendo'
    }
];

function buscaLivro(id) {
    return livros.findIndex(livro => livro.id === Number(id));
}

app.get('/', (req, res) => {
    res.status(200).send('Curso de Node.js');
});

app.get('/livros', (req, res) => {
    res.status(200).json(livros);
});

app.get('/livros/:id', (req, res) => {
    const index = buscaLivro(req.params.id);
    res.status(200).json(livros[index]);
});

app.post('/livros', (req, res) => {
    livros.push(req.body);
    res.status(201).send('Livro cadastrado com sucesso');
});

app.put('/livros/:id', (req, res) => {
    const index = buscaLivro(req.params.id);
    livros[index].titulo = req.body.titulo;
    res.status(200).json(livros);
});

app.delete('/livros/:id', (req, res) => {
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1);
    res.status(200).send('Livro removido com sucesso');
});

export default app;