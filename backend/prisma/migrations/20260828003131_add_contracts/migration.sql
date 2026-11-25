/*
  Warnings:

  - The primary key for the `audit_logs` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `audit_logs` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `chat_messages` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `chat_messages` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `customers` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `address` on the `customers` table. All the data in the column will be lost.
  - You are about to drop the column `customer_number` on the `customers` table. All the data in the column will be lost.
  - You are about to drop the column `internet_plan` on the `customers` table. All the data in the column will be lost.
  - You are about to drop the column `last_payment_date` on the `customers` table. All the data in the column will be lost.
  - You are about to drop the column `last_payment_status` on the `customers` table. All the data in the column will be lost.
  - The `id` column on the `customers` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `payments` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `customer_id` on the `payments` table. All the data in the column will be lost.
  - The `id` column on the `payments` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `work_tickets` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `customer_id` on the `work_tickets` table. All the data in the column will be lost.
  - The `id` column on the `work_tickets` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `assigned_tech_id` column on the `work_tickets` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `finished_tech_id` column on the `work_tickets` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `user_id` on the `audit_logs` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `target_id` on the `audit_logs` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `customer_id` on the `chat_messages` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `contract_id` to the `payments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contract_id` to the `work_tickets` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `created_support_id` on the `work_tickets` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "ClientStatus" AS ENUM ('ACTIVE', 'SUSPENDED', 'CANCELLED', 'PENDING_INSTALLATION');

-- DropForeignKey
ALTER TABLE "audit_logs" DROP CONSTRAINT "audit_logs_user_id_fkey";

-- DropForeignKey
ALTER TABLE "chat_messages" DROP CONSTRAINT "chat_messages_customer_id_fkey";

-- DropForeignKey
ALTER TABLE "payments" DROP CONSTRAINT "payments_customer_id_fkey";

-- DropForeignKey
ALTER TABLE "work_tickets" DROP CONSTRAINT "work_tickets_assigned_tech_id_fkey";

-- DropForeignKey
ALTER TABLE "work_tickets" DROP CONSTRAINT "work_tickets_created_support_id_fkey";

-- DropForeignKey
ALTER TABLE "work_tickets" DROP CONSTRAINT "work_tickets_customer_id_fkey";

-- DropForeignKey
ALTER TABLE "work_tickets" DROP CONSTRAINT "work_tickets_finished_tech_id_fkey";

-- DropIndex
DROP INDEX "customers_customer_number_key";

-- DropIndex
DROP INDEX "payments_customer_id_paid_at_idx";

-- DropIndex
DROP INDEX "work_tickets_customer_id_idx";

-- AlterTable
ALTER TABLE "audit_logs" DROP CONSTRAINT "audit_logs_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "user_id",
ADD COLUMN     "user_id" INTEGER NOT NULL,
DROP COLUMN "target_id",
ADD COLUMN     "target_id" INTEGER NOT NULL,
ADD CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "chat_messages" DROP CONSTRAINT "chat_messages_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "customer_id",
ADD COLUMN     "customer_id" INTEGER NOT NULL,
ADD CONSTRAINT "chat_messages_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "customers" DROP CONSTRAINT "customers_pkey",
DROP COLUMN "address",
DROP COLUMN "customer_number",
DROP COLUMN "internet_plan",
DROP COLUMN "last_payment_date",
DROP COLUMN "last_payment_status",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "customers_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "payments" DROP CONSTRAINT "payments_pkey",
DROP COLUMN "customer_id",
ADD COLUMN     "contract_id" INTEGER NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "payments_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "work_tickets" DROP CONSTRAINT "work_tickets_pkey",
DROP COLUMN "customer_id",
ADD COLUMN     "contract_id" INTEGER NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "assigned_tech_id",
ADD COLUMN     "assigned_tech_id" INTEGER,
DROP COLUMN "created_support_id",
ADD COLUMN     "created_support_id" INTEGER NOT NULL,
DROP COLUMN "finished_tech_id",
ADD COLUMN     "finished_tech_id" INTEGER,
ADD CONSTRAINT "work_tickets_pkey" PRIMARY KEY ("id");

-- CreateTable
CREATE TABLE "contracts" (
    "id" SERIAL NOT NULL,
    "contract_number" TEXT NOT NULL,
    "customer_id" INTEGER NOT NULL,
    "address" TEXT NOT NULL,
    "internet_plan" TEXT NOT NULL,
    "ip_address" TEXT,
    "router_mac" TEXT,
    "cutoff_day" INTEGER NOT NULL DEFAULT 5,
    "status" "ClientStatus" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contracts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "contracts_contract_number_key" ON "contracts"("contract_number");

-- CreateIndex
CREATE UNIQUE INDEX "contracts_customer_id_key" ON "contracts"("customer_id");

-- CreateIndex
CREATE INDEX "contracts_customer_id_idx" ON "contracts"("customer_id");

-- CreateIndex
CREATE INDEX "contracts_status_idx" ON "contracts"("status");

-- CreateIndex
CREATE INDEX "audit_logs_user_id_idx" ON "audit_logs"("user_id");

-- CreateIndex
CREATE INDEX "audit_logs_target_table_target_id_idx" ON "audit_logs"("target_table", "target_id");

-- CreateIndex
CREATE INDEX "chat_messages_customer_id_created_at_idx" ON "chat_messages"("customer_id", "created_at");

-- CreateIndex
CREATE INDEX "payments_contract_id_paid_at_idx" ON "payments"("contract_id", "paid_at");

-- CreateIndex
CREATE INDEX "work_tickets_assigned_tech_id_scheduled_date_idx" ON "work_tickets"("assigned_tech_id", "scheduled_date");

-- CreateIndex
CREATE INDEX "work_tickets_contract_id_idx" ON "work_tickets"("contract_id");

-- AddForeignKey
ALTER TABLE "contracts" ADD CONSTRAINT "contracts_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "customers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "customers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_tickets" ADD CONSTRAINT "work_tickets_assigned_tech_id_fkey" FOREIGN KEY ("assigned_tech_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_tickets" ADD CONSTRAINT "work_tickets_created_support_id_fkey" FOREIGN KEY ("created_support_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_tickets" ADD CONSTRAINT "work_tickets_contract_id_fkey" FOREIGN KEY ("contract_id") REFERENCES "contracts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_tickets" ADD CONSTRAINT "work_tickets_finished_tech_id_fkey" FOREIGN KEY ("finished_tech_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_contract_id_fkey" FOREIGN KEY ("contract_id") REFERENCES "contracts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
