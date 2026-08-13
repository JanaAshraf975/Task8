
import { Router } from "express";
import * as logsServices from "./logs.services.js"

const router=Router()
router.post("/createLogsCollection" , logsServices.createCollection)
router.post("/createLog",logsServices.createLog )

export default router;