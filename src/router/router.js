import { createUser, findAll, findID, userDelete, userUpdate } from "../controller/user.controller.js";
import {Router} from 'express'

const router = Router()
router.get('/',findAll)
router.get('/:id',findID)
router.post('/',createUser)
router.patch('/:id', userUpdate)
router.delete('/:id',userDelete)

export {router}
