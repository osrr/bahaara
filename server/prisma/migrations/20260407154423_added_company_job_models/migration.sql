-- AlterTable
ALTER TABLE "Experience" ADD COLUMN     "shipId" TEXT;

-- CreateTable
CREATE TABLE "CompanyProfile" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imo" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "website" TEXT,
    "countryCode" TEXT,
    "description" TEXT,
    "address" TEXT,
    "status" TEXT,

    CONSTRAINT "CompanyProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CompanyJobs" (
    "companyId" TEXT NOT NULL,
    "jobId" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Job" (
    "id" TEXT NOT NULL,
    "shipId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "doj" TIMESTAMP(3) NOT NULL,
    "contract_duration" INTEGER NOT NULL,
    "salary" INTEGER NOT NULL,
    "trad_area" TEXT NOT NULL,
    "req_citizenship" TEXT NOT NULL,

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ship" (
    "id" TEXT NOT NULL,
    "imo" TEXT,
    "name" TEXT NOT NULL,
    "type" TEXT,
    "flag" TEXT,
    "year" TIMESTAMP(3),
    "tonnage" TEXT,
    "engineId" INTEGER,
    "e_pow" TEXT,

    CONSTRAINT "Ship_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EngineType" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "EngineType_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CompanyProfile_name_key" ON "CompanyProfile"("name");

-- CreateIndex
CREATE UNIQUE INDEX "CompanyProfile_imo_key" ON "CompanyProfile"("imo");

-- CreateIndex
CREATE UNIQUE INDEX "CompanyJobs_jobId_key" ON "CompanyJobs"("jobId");

-- CreateIndex
CREATE UNIQUE INDEX "Ship_imo_key" ON "Ship"("imo");

-- AddForeignKey
ALTER TABLE "Experience" ADD CONSTRAINT "Experience_shipId_fkey" FOREIGN KEY ("shipId") REFERENCES "Ship"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_shipId_fkey" FOREIGN KEY ("shipId") REFERENCES "Ship"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ship" ADD CONSTRAINT "Ship_engineId_fkey" FOREIGN KEY ("engineId") REFERENCES "EngineType"("id") ON DELETE SET NULL ON UPDATE CASCADE;
