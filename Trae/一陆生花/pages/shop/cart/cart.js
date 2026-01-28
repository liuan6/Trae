// pages/shop/cart/cart.js
const db = require('../../../utils/db.js');

Page({
  data: {
    cartList: [],
    totalPrice: '0.00',
    totalCount: 0,
    isAllSelected: true
  },

  onShow() {
    try {
      this.loadCart();
    } catch (e) {
      console.error('Failed to load cart:', e);
      wx.showToast({ title: '购物车加载失败', icon: 'none' });
    }
  },

  loadCart() {
    const cartList = db.getCart() || []; // Ensure array
    this.setData({ cartList });
    this.calculateTotal();
  },

  toggleSelect(e) {
    const index = e.currentTarget.dataset.index;
    const key = `cartList[${index}].selected`;
    this.setData({
      [key]: !this.data.cartList[index].selected
    });
    this.calculateTotal();
  },

  toggleSelectAll() {
    const isAllSelected = !this.data.isAllSelected;
    const cartList = this.data.cartList.map(item => ({ ...item, selected: isAllSelected }));
    this.setData({ cartList, isAllSelected });
    this.calculateTotal();
  },

  updateCount(e) {
    const { index, type } = e.currentTarget.dataset;
    const item = this.data.cartList[index];
    let newCount = item.count;

    if (type === 'plus') {
      newCount++;
    } else if (type === 'minus') {
      if (newCount > 1) newCount--;
    }

    if (newCount !== item.count) {
      db.updateCartItem(item.productId, item.spec, { count: newCount });
      this.setData({
        [`cartList[${index}].count`]: newCount
      });
      this.calculateTotal();
    }
  },

  deleteItem(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.cartList[index];
    wx.showModal({
      title: '提示',
      content: '确定要删除该商品吗？',
      success: (res) => {
        if (res.confirm) {
          db.updateCartItem(item.productId, item.spec, { count: 0 }); // 0 means delete
          this.loadCart(); // Reload
        }
      }
    });
  },

  calculateTotal() {
    let total = 0;
    let count = 0;
    let allSelected = true;

    if (!this.data.cartList || this.data.cartList.length === 0) {
      this.setData({
        totalPrice: '0.00',
        totalCount: 0,
        isAllSelected: false
      });
      return;
    }

    this.data.cartList.forEach(item => {
      if (item.selected) {
        total += item.price * item.count;
        count += item.count;
      } else {
        allSelected = false;
      }
    });

    this.setData({
      totalPrice: total.toFixed(2),
      totalCount: count,
      isAllSelected: allSelected
    });
  },

  checkout() {
    if (this.data.totalCount === 0) {
      wx.showToast({ title: '请选择商品', icon: 'none' });
      return;
    }

    const currentUser = db.getCurrentUser();
    if (!currentUser) {
      wx.showModal({
        title: '提示',
        content: '请先登录后再进行结算',
        confirmText: '去登录',
        success: (res) => {
          if (res.confirm) {
            wx.switchTab({ url: '/pages/user/index/index' });
          }
        }
      });
      return;
    }

    wx.showLoading({ title: '创建订单中...' });

    setTimeout(() => {
      const selectedItems = this.data.cartList.filter(item => item.selected);
      
      // Create order
      db.createOrder({
        items: selectedItems,
        totalAmount: parseFloat(this.data.totalPrice),
        paymentMethod: '微信支付' // Default mock
      });

      // Clear cart (remove selected items)
      db.clearCart();

      wx.hideLoading();
      wx.showToast({
        title: '支付成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          setTimeout(() => {
            wx.navigateTo({ url: '/pages/user/orders/orders' });
          }, 1500);
        }
      });
    }, 1000);
  },

  goShop() {
    wx.switchTab({ url: '/pages/shop/shop' });
  }
})
