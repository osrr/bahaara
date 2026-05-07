/*
  Warnings:

  - The `year` column on the `Ship` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `tonnage` column on the `Ship` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `e_pow` column on the `Ship` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Ship" ADD COLUMN     "e_count" INTEGER DEFAULT 1,
ADD COLUMN     "e_model" TEXT,
DROP COLUMN "year",
ADD COLUMN     "year" INTEGER,
DROP COLUMN "tonnage",
ADD COLUMN     "tonnage" INTEGER,
DROP COLUMN "e_pow",
ADD COLUMN     "e_pow" INTEGER;
