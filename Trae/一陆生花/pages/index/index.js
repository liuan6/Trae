// pages/index/index.js
Page({
  data: {
    banners: [
      { id: 1, title: '东坑印象', color: '#00897B' },
      { id: 2, title: '非遗文化节', color: '#C0A062' },
      { id: 3, title: '青梅丰收季', color: '#7CB342' }
    ],
    heritages: [
      { id: 1, name: '高景（飘色）', color: '#FFAB91' },
      { id: 2, name: '地景', color: '#C5E1A5' },
      { id: 3, name: '擂茶制作', color: '#CE93D8' }
    ],
    products: [
      { id: 1, name: '特级青梅干', price: '28.00', bg: '#F1F8E9' },
      { id: 2, name: '手工青梅酒', price: '128.00', bg: '#FFF8E1' },
      { id: 3, name: '酸甜青梅酱', price: '35.00', bg: '#E0F2F1' },
      { id: 4, name: '客家土特产', price: '50.00', bg: '#FBE9E7' }
    ]
  },

  navigateTo(e) {
    const url = e.currentTarget.dataset.url;
    wx.navigateTo({ url });
  },

  switchTab(e) {
    const url = e.currentTarget.dataset.url;
    wx.switchTab({ url });
  },

  viewProduct(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/product/product?id=${id}`
    });
  }
})
