import prisma from "@/lib/prisma";

interface AuditParams {
  action: string;
  entityType: string;
  entityId: string;
  oldData?: any;
  newData?: any;
  userId: string;
}

export async function createAuditLog(params: AuditParams) {
  return prisma.auditLog.create({
    data: {
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      oldData: params.oldData ? JSON.stringify(params.oldData) : null,
      newData: params.newData ? JSON.stringify(params.newData) : null,
      userId: params.userId,
    },
  });
}
