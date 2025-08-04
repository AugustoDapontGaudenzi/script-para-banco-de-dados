import express from "express";
import { PrismaClient } from './generated/prisma';

const prisma = new PrismaClient();
const app = express();

app.use(express.json());

    app.get('/usuarios', async (req, res) => 
        {
            const users = await prisma.user.findMany(); // Remova o ponto antes de 'prisma'
            res.status(200).json(users);
        });

app.post('/usuarios', async (req, res) => {
    try {
            const user = await prisma.user.create({
                    data: 
                    {
                        email: req.body.email,
                        name: req.body.name,
                        password: req.body.password
                    }
                    })
                        res.status(201).json({ message: "Usuário Criado Com Sucesso!", user });
                    } 
                    catch (error) 
                    {
                        console.error(error);
                        res.status(500).json({ message: "Erro ao criar usuário." });
                    }
                    })

                    app.put('/usuarios/:id', async (req, res) => {
                try {
                      
                    const user = await prisma.user.update(
                    {
                    where:
                        {
                            id:req.params.id
                        },
                     data: 
                        {
                            email: req.body.email,
                            name: req.body.name,
                            password: req.body.password
                        }
                    })
                        res.status(200).json({ message: "Usuário Editado Com Sucesso!", user });
                    } 
                        catch (error) 
                        {
                            console.error(error);
                            res.status(500).json({ message: "Erro ao Editar O Usuário." });
                        }
                    })

                        app.delete('/usuarios/:id', async (req, res) => {
                            await prisma.user.delete({
                                where:
                                {
                                     id:req.params.id
                                }
                                    
                            })
                            res.status(200).json({message:"Usuário Deletado Com Sucesso!"})
                        })
                            app.listen(3000, () => 
                            {
                                console.log("Servidor rodando na porta 3000");
                            })
        






    // // CRIAR
    // // LER
    //    DELETAR
    //    EDITAR

    // CRUD
    // CREATE
    // READ
    // UPDATE
    // DELETE