-- AlterTable
ALTER TABLE "Pet_Detail" ADD COLUMN     "parent" TEXT[] DEFAULT ARRAY[]::TEXT[];
