import { demoStore } from "../demo-store";

export async function createPayment(
  data: {
    orderId: number;
    amount: number;
    authority: string;
  }
) {
  return demoStore.payment.create({
    data: {
      orderId: data.orderId,
      amount: data.amount,
      authority: data.authority,
      status: "PENDING",
    },
  });
}

export async function findPaymentByAuthority(
  authority: string
) {
  return demoStore.payment.findUnique({
    where: {
      authority,
    },

    include: {
      order: true,
    },
  });
}

export async function markPaymentAsPaid(
  paymentId: number,
  transactionId: string
) {
  return demoStore.payment.update({
    where: {
      id: paymentId,
    },

    data: {
      status: "PAID",
      transactionId,
      paidAt: new Date(),
    },
  });
}

export async function markPaymentAsFailed(
  paymentId: number
) {
  return demoStore.payment.update({
    where: {
      id: paymentId,
    },

    data: {
      status: "FAILED",
    },
  });
}


export async function findPendingPaymentByOrder(
  orderId: number
) {
  return demoStore.payment.findFirst({
    where: {
      orderId,
      status: "PENDING",
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
