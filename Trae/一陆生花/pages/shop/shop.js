// pages/shop/shop.js
const db = require('../../utils/db.js');

Page({
  data: {
    activeCategory: 0,
    products: [
      { id: 1, name: '东坑特级青梅干', desc: '酸甜适中，肉厚核小', price: '28.00', categoryId: 2, color: '#AED581' },
      { id: 2, name: '五年陈酿青梅酒', desc: '口感醇厚，回味悠长', price: '128.00', categoryId: 1, color: '#FFF59D' },
      { id: 3, name: '手工青梅酱', desc: '无添加，早餐伴侣', price: '35.00', categoryId: 2, color: '#C5E1A5' },
      { id: 4, name: '非遗剪纸摆件', desc: '传统工艺，精美礼品', price: '88.00', categoryId: 3, color: '#FFAB91' },
      { id: 5, name: '客家擂茶礼盒', desc: '地道风味，健康养生', price: '58.00', categoryId: 4, color: '#B39DDB' },
      { id: 6, name: '青梅果脯家庭装', desc: '超值大份，全家共享', price: '45.00', categoryId: 2, color: '#DCEDC8' }
    ]
  },

  switchCategory(e) {
    const id = parseInt(e.currentTarget.dataset.id);
    this.setData({ activeCategory: id });
    wx.showToast({
      title: '切换分类: ' + id,
      icon: 'none'
    });
  },

  viewProduct(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/product/product?id=${id}`
    });
  },

  addToCart(e) {
    const id = e.currentTarget.dataset.id;
    const product = this.data.products.find(p => p.id === id);
    if (product) {
      db.addToCart({
        productId: product.id,
        productName: product.name,
        price: parseFloat(product.price),
        spec: '默认规格',
        image: product.color,
        count: 1
      });
      wx.showToast({
        title: '已加入购物车',
        icon: 'success'
      });
    }
  },

  goToCart() {
    wx.navigateTo({
      url: '/pages/shop/cart/cart',
      fail: (err) => {
        console.error('Nav to cart failed:', err);
        wx.showToast({ title: '无法打开购物车', icon: 'none' });
      }
    });
  }
})
