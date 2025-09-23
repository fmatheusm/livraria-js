import express from 'express';
import connectDatabase from './config/dbConnect.js';
import routes from './routes/index.js';

const connection = await connectDatabase();

connection.on('error', error => {
    console.log('Erro de conexão', error);
})

connection.once('open', () => {
    console.log('Conexão com o banco feita com sucesso');
})

const app = express();
routes(app);

app.delete('/livros/:id', (req, res) => {
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1);
    res.status(200).send('Livro removido com sucesso');
});

export default app;