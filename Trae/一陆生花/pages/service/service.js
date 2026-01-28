// pages/service/service.js
Page({
  data: {
    routes: [
      { id: 1, name: '非遗探寻一日游', tags: '文化深度', desc: '非遗文化馆 -> 高景展示区 -> 擂茶体验', color: '#FFAB91' },
      { id: 2, name: '青梅之乡两日游', tags: '休闲度假', desc: '共光梅园 -> 河畔金谷 -> 民宿体验', color: '#AED581' }
    ]
  },

  viewRoute(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '查看路线详情: ' + id,
      icon: 'none'
    });
  }
})
