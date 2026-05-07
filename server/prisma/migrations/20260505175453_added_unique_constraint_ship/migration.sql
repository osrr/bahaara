/*
  Warnings:

  - A unique constraint covering the columns `[id,name,imo]` on the table `Ship` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Ship_id_name_imo_key" ON "Ship"("id", "name", "imo");
