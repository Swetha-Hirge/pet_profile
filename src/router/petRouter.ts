import { Router } from "express";
import {getPetDetails, searchBySpecies , getPetById} from "../controller/petController.js"
const router = Router();

router.get("/getPetDetails", getPetDetails);
router.get("/searchBySpecies", searchBySpecies);
router.get("/getPetById", getPetById)

export default router