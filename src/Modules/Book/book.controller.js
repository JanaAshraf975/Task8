import { Router } from "express";
import * as bookService from "./book.service.js";

const router=Router();
router.post("/create" , bookService.createCollection)
router.post("/createBook" ,bookService.create )
router.post("/createAuthor" , bookService.createAuthor)
router.post("/index" , bookService.createIndex)
router.post("/batch" , bookService.createMany)
router.patch("/update",bookService.updateBook)
router.get("/title", bookService.findBook)
router.get("/books",bookService.findBooks)
router.get("/genre",bookService.findByGenre)
router.get("/skip_limit",bookService.skip_limit)
router.get("/agg1",bookService.agg1);
router.get("/agg2",bookService.agg2);
router.get("/agg3",bookService.agg3);
router.delete("/delete",bookService.deleteByYear);
router.get("/exclude_geners" , bookService.execludes_generes);
router.get("/year_int",bookService.year_int);


export default router;