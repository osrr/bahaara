/*
  Warnings:

  - You are about to drop the column `engineId` on the `Ship` table. All the data in the column will be lost.
  - You are about to drop the `EngineType` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Ship" DROP CONSTRAINT "Ship_engineId_fkey";

-- AlterTable
ALTER TABLE "Ship" DROP COLUMN "engineId",
ADD COLUMN     "e_type" TEXT;

-- DropTable
DROP TABLE "EngineType";
