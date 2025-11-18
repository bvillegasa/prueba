const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Crear directorio data si no existe
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

// Función para leer archivo
function readFile(filename) {
    const filePath = path.join(DATA_DIR, filename);
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf8');
        return data ? JSON.parse(data) : [];
    }
    return [];
}

// Función para escribir archivo
function writeFile(filename, data) {
    const filePath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Rutas API para Usuarios
app.get('/api/usuarios', (req, res) => {
    const usuarios = readFile('usuarios.txt');
    res.json(usuarios);
});

app.post('/api/usuarios', (req, res) => {
    const usuarios = readFile('usuarios.txt');
    usuarios.push(req.body);
    writeFile('usuarios.txt', usuarios);
    res.json({ success: true });
});

app.put('/api/usuarios/:id', (req, res) => {
    const usuarios = readFile('usuarios.txt');
    const index = usuarios.findIndex(u => u.IdUsuario === req.params.id);
    if (index !== -1) {
        usuarios[index] = req.body;
        writeFile('usuarios.txt', usuarios);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Usuario no encontrado' });
    }
});

app.delete('/api/usuarios/:id', (req, res) => {
    const usuarios = readFile('usuarios.txt');
    const filtered = usuarios.filter(u => u.IdUsuario !== req.params.id);
    writeFile('usuarios.txt', filtered);
    res.json({ success: true });
});

app.put('/api/usuarios', (req, res) => {
    writeFile('usuarios.txt', req.body);
    res.json({ success: true });
});

// Rutas API para Productos
app.get('/api/productos', (req, res) => {
    const productos = readFile('productos.txt');
    res.json(productos);
});

app.post('/api/productos', (req, res) => {
    const productos = readFile('productos.txt');
    productos.push(req.body);
    writeFile('productos.txt', productos);
    res.json({ success: true });
});

app.put('/api/productos/:id', (req, res) => {
    const productos = readFile('productos.txt');
    const index = productos.findIndex(p => p.idProducto === req.params.id);
    if (index !== -1) {
        productos[index] = req.body;
        writeFile('productos.txt', productos);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

app.delete('/api/productos/:id', (req, res) => {
    const productos = readFile('productos.txt');
    const filtered = productos.filter(p => p.idProducto !== req.params.id);
    writeFile('productos.txt', filtered);
    res.json({ success: true });
});

// Rutas API para Categorías
app.get('/api/categorias', (req, res) => {
    const categorias = readFile('categorias.txt');
    res.json(categorias);
});

app.post('/api/categorias', (req, res) => {
    const categorias = readFile('categorias.txt');
    categorias.push(req.body);
    writeFile('categorias.txt', categorias);
    res.json({ success: true });
});

app.put('/api/categorias/:id', (req, res) => {
    const categorias = readFile('categorias.txt');
    const index = categorias.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
        categorias[index] = req.body;
        writeFile('categorias.txt', categorias);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Categoría no encontrada' });
    }
});

app.delete('/api/categorias/:id', (req, res) => {
    const categorias = readFile('categorias.txt');
    const filtered = categorias.filter(c => c.id !== req.params.id);
    writeFile('categorias.txt', filtered);
    res.json({ success: true });
});

// Rutas API para Carrito
app.get('/api/carrito', (req, res) => {
    const carrito = readFile('carrito.txt');
    res.json(carrito);
});

app.post('/api/carrito', (req, res) => {
    const carrito = readFile('carrito.txt');
    carrito.push(req.body);
    writeFile('carrito.txt', carrito);
    res.json({ success: true });
});

app.put('/api/carrito/:id', (req, res) => {
    const carrito = readFile('carrito.txt');
    const index = carrito.findIndex(item => item.idProducto === req.params.id);
    if (index !== -1) {
        carrito[index] = req.body;
        writeFile('carrito.txt', carrito);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Item no encontrado' });
    }
});

app.delete('/api/carrito/:id', (req, res) => {
    const carrito = readFile('carrito.txt');
    const filtered = carrito.filter(item => item.idProducto !== req.params.id);
    writeFile('carrito.txt', filtered);
    res.json({ success: true });
});

// Rutas API para Compras
app.get('/api/compras', (req, res) => {
    const compras = readFile('compras.txt');
    res.json(compras);
});

app.post('/api/compras', (req, res) => {
    const compras = readFile('compras.txt');
    compras.push(req.body);
    writeFile('compras.txt', compras);
    res.json({ success: true });
});

// Rutas API para Canjes
app.get('/api/canjes', (req, res) => {
    const canjes = readFile('canjes.txt');
    res.json(canjes);
});

app.post('/api/canjes', (req, res) => {
    const canjes = readFile('canjes.txt');
    canjes.push(req.body);
    writeFile('canjes.txt', canjes);
    res.json({ success: true });
});

// Rutas API para Ganancias
app.get('/api/ganancias', (req, res) => {
    const ganancias = readFile('ganancias.txt');
    res.json(ganancias);
});

app.post('/api/ganancias', (req, res) => {
    const ganancias = readFile('ganancias.txt');
    ganancias.push(req.body);
    writeFile('ganancias.txt', ganancias);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
