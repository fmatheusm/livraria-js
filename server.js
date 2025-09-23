// import http from "http";
import 'dotenv/config'
import app from "./src/app.js";
const PORT = 3000;

// const rotas = {
//     "/": "Curso de Js Node.js",
//     "/livros": "Estou na rota livros",
//     "/autores": "Estou na rota autores"
// };

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { "content-type": "text/plain" });
//     res.end(rotas[req.url]);
// });

// server.listen(PORT, () => {
//     console.log("servidor escutando!");
// });

app.listen(PORT, () => {
    console.log("servidor escutando!");
});