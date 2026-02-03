import { Router } from "express";
import { getPetDetails, searchBySpecies, getPetById } from "../controller/petController.js";
import { validateQuery } from "../middilware/validate.js";
import { petListQuerySchema, speciesQuerySchema, idQuerySchema } from "../validators/pet.schema.js";

const router = Router();

router.get("/getPetDetails", validateQuery(petListQuerySchema), getPetDetails);
router.get("/searchBySpecies", validateQuery(speciesQuerySchema), searchBySpecies);
router.get("/getPetById", validateQuery(idQuerySchema), getPetById);

export default router;
