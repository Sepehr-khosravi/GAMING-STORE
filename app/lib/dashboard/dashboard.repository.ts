import { demoStore } from "../demo-store";

export async function getDashboardRawData() {
  const now = new Date();

  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

  const startOfCurrentMonth = new Date(
    now.getFullYear(),
    now.getMonth(),
    1
  );

  const startOfNextMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    1
  );

  const startOfPreviousMonth = new Date(
    now.getFullYear(),
    now.getMonth() - 1,
    1
  );

  const startOfPreviousMonthEnd = startOfCurrentMonth;

  const [
    totalRevenueResult,
    todayRevenueResult,
    currentMonthRevenueResult,
    previousMonthRevenueResult,

    totalOrders,
    paidOrders,
    pendingOrders,
    cancelledOrders,
    refundedOrders,

    totalUsers,
    newUsersThisMonth,

    totalProducts,
    lowStock,
    outOfStock,

    paidOrderAmountResult,

    currentMonthPayments,
    previousMonthPayments,

    topProducts,

    orderStatusGroups,
  ] = await Promise.all([
    // =========================
    // TOTAL REVENUE
    // =========================

    demoStore.payment.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: "PAID",
      },
    }),

    // =========================
    // TODAY REVENUE
    // =========================

    demoStore.payment.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: "PAID",
        paidAt: {
          gte: startOfToday,
          lt: startOfTomorrow,
        },
      },
    }),

    // =========================
    // CURRENT MONTH REVENUE
    // =========================

    demoStore.payment.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: "PAID",
        paidAt: {
          gte: startOfCurrentMonth,
          lt: startOfNextMonth,
        },
      },
    }),

    // =========================
    // PREVIOUS MONTH REVENUE
    // =========================

    demoStore.payment.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: "PAID",
        paidAt: {
          gte: startOfPreviousMonth,
          lt: startOfPreviousMonthEnd,
        },
      },
    }),

    // =========================
    // ORDERS
    // =========================

    demoStore.order.count(),

    demoStore.order.count({
      where: {
        paymentStatus: "PAID",
      },
    }),

    demoStore.order.count({
      where: {
        paymentStatus: "PENDING",
      },
    }),

    demoStore.order.count({
      where: {
        status: "CANCELLED",
      },
    }),

    demoStore.order.count({
      where: {
        paymentStatus: "REFUNDED",
      },
    }),

    // =========================
    // USERS
    // =========================

    demoStore.user.count(),

    demoStore.user.count({
      where: {
        createdAt: {
          gte: startOfCurrentMonth,
          lt: startOfNextMonth,
        },
      },
    }),

    // =========================
    // PRODUCTS
    // =========================

    demoStore.product.count(),

    demoStore.product.count({
      where: {
        count: {
          gt: 0,
          lte: 5,
        },
        isActive: true,
      },
    }),

    demoStore.product.count({
      where: {
        count: 0,
      },
    }),

    // =========================
    // AVERAGE ORDER VALUE
    // =========================

    demoStore.payment.aggregate({
      _sum: {
        amount: true,
      },
      _count: {
        id: true,
      },
      where: {
        status: "PAID",
      },
    }),

   
   // =========================
   // CURRENT MONTH CHART
   // =========================
   
   demoStore.payment.findMany({
     where: {
       status: "PAID",
       paidAt: {
         gte: startOfCurrentMonth,
         lt: startOfNextMonth,
       },
     },
     select: {
       amount: true,
       paidAt: true,
     },
     orderBy: {
       paidAt: "asc",
     },
   }),

  // =========================
  // PREVIOUS MONTH CHART
  // =========================
  
  demoStore.payment.findMany({
    where: {
      status: "PAID",
      paidAt: {
        gte: startOfPreviousMonth,
        lt: startOfPreviousMonthEnd,
      },
    },
    select: {
      amount: true,
      paidAt: true,
    },
    orderBy: {
      paidAt: "asc",
    },
  }),

    // =========================
    // TOP PRODUCTS
    // =========================

    demoStore.orderItem.findMany({
      where: {
        order: {
          paymentStatus: "PAID",
        },
      },
      select: {
        productId: true,
        productTitle: true,
        quantity: true,
        totalPrice: true,
      },
    }),

    // =========================
    // ORDER STATUS
    // =========================

    demoStore.order.groupBy({
      by: ["status"],
      _count: {
        id: true,
      },
    }),
  ]);

  return {
    startOfCurrentMonth,
    startOfNextMonth,
    startOfPreviousMonth,
    startOfPreviousMonthEnd,

    totalRevenueResult,
    todayRevenueResult,
    currentMonthRevenueResult,
    previousMonthRevenueResult,

    totalOrders,
    paidOrders,
    pendingOrders,
    cancelledOrders,
    refundedOrders,

    totalUsers,
    newUsersThisMonth,

    totalProducts,
    lowStock,
    outOfStock,

    paidOrderAmountResult,

    currentMonthPayments,
    previousMonthPayments,

    topProducts,

    orderStatusGroups,
  };
}