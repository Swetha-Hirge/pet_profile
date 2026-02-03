import {Express, Request, Response} from 'express';
import prisma from "../../db/db.config.js";
import type { Species } from "@prisma/client";
import { petListQuerySchema, speciesQuerySchema, idQuerySchema } from "../validators/pet.schema.js";

export const getPetDetails = async (req:Request, res:Response) => {
  try {
    const { page, limit, order } = petListQuerySchema.parse(req.query);
    let skip = (page - 1) * limit // (5-1)* 5 => 4*5 =>20
    let [total, pets] = await Promise.all([
        prisma.pet_Detail.count(),
        prisma.pet_Detail.findMany({
            skip,
            take: limit,
            orderBy: {createdAt: order}
        })

    ])
    let totalPages = Math.ceil(total/limit)
    if (total == 0) {
      return res.status(404).send("details not found");
    }    return res.status(200).json({
      page,
      limit,
      total,
      totalPages,
      data: pets,
    });
    // const pets = await prisma.pet_Detail.findMany();
    // if (pets.length == 0) {
    //   return res.status(404).send("details not found");
    // }
    // return res.status(200).send(pets);
  } catch (e:any) {
    return res.status(500).send({
      message: "server error",
      error: e.message,
    });
  }
};

export const searchBySpecies = async (req:Request, res:Response) => {
  try {
    const {species} = speciesQuerySchema.parse({
      species:String(req.query.species ?? "").toUpperCase(),
    });
    
    const pets = await prisma.pet_Detail.findMany({
      where: {
        species
      },
    });
    if (pets.length == 0) {
      return res.status(404).send("details not found");
    }
    return res.status(200).send(pets);
  } catch (e:any) {
    return res.status(500).send({
      message: "server error",
      error: e.message,
    });
  }
};

export const getPetById = async (req:Request, res:Response) => {
  try {
    const { id } = idQuerySchema.parse(req.query);    
    const pets = await prisma.pet_Detail.findUnique({
      where: {
        id: id,
      },
    });
    if (!pets) {
      return res.status(404).send("details not found");
    }
    return res.status(200).send(pets);
  } catch (e:any) {
    return res.status(500).send({
      message: "server error",
      error: e.message,
    });
  }
};
