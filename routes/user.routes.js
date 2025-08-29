import {Router} from "express";

const userRouter = Router();

userRouter.get('/' , (req,res) => res.send({title : 'GET all users'}))
userRouter.get('/:id' , (req,res) => res.send({title : 'GET user'}))
userRouter.post('/' , (req,res) => res.send({title : 'create  users'}))
userRouter.put('/:id' , (req,res) => res.send({title : 'update users'}))
userRouter.delete('/:id' , (req,res) => res.send({title : 'delete users'}))

export default userRouter;