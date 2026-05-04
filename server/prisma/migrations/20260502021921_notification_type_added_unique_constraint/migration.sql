/*
  Warnings:

  - A unique constraint covering the columns `[senderId,recipientId,type]` on the table `Notification` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Notification_senderId_recipientId_type_key" ON "Notification"("senderId", "recipientId", "type");
