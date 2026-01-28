// pages/user/orders/orders.js
const db = require('../../../utils/db.js');

Page({
  data: {
    orders: []
  },

  onShow() {
    this.loadOrders();
  },

  loadOrders() {
    const orders = db.getOrders();
    const formattedOrders = orders.map(order => {
      const date = new Date(order.createTime);
      
      // Format logistics time
      if (order.logistics && order.logistics.traces) {
        order.logistics.traces = order.logistics.traces.map(t => {
          const tDate = new Date(t.time);
          t.timeStr = `${tDate.getMonth() + 1}-${tDate.getDate()} ${tDate.getHours()}:${tDate.getMinutes()}`;
          return t;
        });
      }

      return {
        ...order,
        timeStr: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`
      };
    });
    this.setData({ orders: formattedOrders });
  }
})
