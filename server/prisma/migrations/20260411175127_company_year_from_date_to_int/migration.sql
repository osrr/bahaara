/*
  Warnings:

  - The `year` column on the `CompanyProfile` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "CompanyProfile" DROP COLUMN "year",
ADD COLUMN     "year" INTEGER;
