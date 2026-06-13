const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json())

mongoose.connect(
    "mongodb://admin:Soy_feliz.15@ac-lmxq8bf-shard-00-00.bdtmoix.mongodb.net:27017,ac-lmxq8bf-shard-00-01.bdtmoix.mongodb.net:27017,ac-lmxq8bf-shard-00-02.bdtmoix.mongodb.net:27017/?ssl=true&replicaSet=atlas-cvylz1-shard-0&authSource=admin&appName=Cluster0",
    {
        dbName:"formulario"
    }
).then(() => console.log("Conectado a Atlas"))
.catch(err => console.log("Error conexión:", err));

const UsuarioSchema = new mongoose.Schema({
    nombre:String,
    correo:String,
    edad:Number
})

const Usuario = mongoose.model("usuarios",UsuarioSchema)

app.post("/guardar", async (req, res) => {
    try {
        const usuario = new Usuario({
            nombre: req.body.nombre,
            correo: req.body.correo,
            edad: req.body.edad
        });
 
        await usuario.save();
 
        res.json({ mensaje: "Usuario guardado" });
 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => {
console.log("Servidor iniciado en puerto 3000");
});