-- AlterTable
ALTER TABLE "Ship" ADD COLUMN     "ownerId" TEXT;

-- AddForeignKey
ALTER TABLE "Ship" ADD CONSTRAINT "Ship_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "CompanyProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;
