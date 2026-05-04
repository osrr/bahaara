/*
  Warnings:

  - Added the required column `type` to the `Notification` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "NotificationEnum" AS ENUM ('PROFILE_VIEW', 'APPLICATION_NEW', 'APPLICATION_VIEW', 'APPLICATION_STATUS');

-- AlterTable
ALTER TABLE "Notification" ADD COLUMN     "type" "NotificationEnum" NOT NULL;
