// pages/detail/product/product.js
const db = require('../../../utils/db.js');
const share = require('../../../utils/share.js');

Page({
  data: {
    product: null,
    selectedSpec: 0
  },

  onLoad(options) {
    // const { id } = options;
    this.loadProduct();
    share.apply(this);
  },

  loadProduct() {
    // 模拟数据
    const mockProduct = {
      id: 'prod_001',
      name: '东坑特级青梅干 (500g)',
      desc: '精选东坑共光村高山青梅，传统工艺制作，酸甜适口，肉厚核小。无添加剂，孕妇儿童皆宜。',
      price: '28.00',
      originalPrice: '35.00',
      sales: 1205,
      specs: ['原味 500g', '紫苏味 500g', '混合口味 1kg'],
      media: {
        images: ['#e0e0e0', '#d0d0d0', '#c0c0c0']
      },
      detailImages: ['#f5f5f5', '#e5e5e5'],
      reviews: [
        { id: 1, user: '梅乡过客', date: '2023-10-15', content: '味道很正宗，小时候的味道！' },
        { id: 2, user: '旅行达人', date: '2023-10-12', content: '包装很精美，送人很有面子。' }
      ]
    };

    this.setData({ product: mockProduct });
    wx.setNavigationBarTitle({ title: '商品详情' });
  },

  selectSpec(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ selectedSpec: index });
  },

  addToCart() {
    db.addToCart({
      productId: this.data.product.id,
      productName: this.data.product.name,
      price: parseFloat(this.data.product.price),
      spec: this.data.product.specs[this.data.selectedSpec],
      image: this.data.product.media.images[0],
      count: 1
    });
    wx.showToast({ title: '已加入购物车', icon: 'success' });
  },

  buyNow() {
    const currentUser = db.getCurrentUser();
    if (!currentUser) {
      wx.showModal({
        title: '提示',
        content: '请先登录后再进行购买',
        confirmText: '去登录',
        success: (res) => {
          if (res.confirm) {
            wx.switchTab({ url: '/pages/user/index/index' });
          }
        }
      });
      return;
    }

    const spec = this.data.product.specs[this.data.selectedSpec];
    const price = this.data.product.price;

    wx.showActionSheet({
      itemList: ['微信支付', '支付宝支付'],
      success: (res) => {
        const paymentMethod = res.tapIndex === 0 ? '微信支付' : '支付宝支付';
        this.processPayment(paymentMethod, spec, price);
      }
    });
  },

  processPayment(method, spec, price) {
    wx.showLoading({ title: '正在创建订单...' });
    
    setTimeout(() => {
      // 1. 创建订单
      const order = db.createOrder({
        productName: this.data.product.name,
        spec: spec,
        price: price,
        paymentMethod: method,
        image: this.data.product.media.images[0]
      });

      // 2. 模拟支付过程
      wx.hideLoading();
      wx.showLoading({ title: '支付中...' });

      setTimeout(() => {
        wx.hideLoading();
        wx.showToast({
          title: '支付成功',
          icon: 'success',
          duration: 2000,
          success: () => {
            setTimeout(() => {
              // 3. 跳转到订单页或提示
              wx.showModal({
                title: '购买成功',
                content: '您可以前往“我的-我的订单”查看详情',
                confirmText: '查看订单',
                cancelText: '继续逛逛',
                success: (res) => {
                  if (res.confirm) {
                    wx.navigateTo({ url: '/pages/user/orders/orders' });
                  }
                }
              });
            }, 1500);
          }
        });
      }, 1000);
    }, 500);
  }
})
