const db = require('./utils/db.js');

App({
  onLaunch() {
    console.log('App Launch');
    // 初始化 Mock 数据库
    try {
      db.init();
    } catch (e) {
      console.error('Database init failed:', e);
    }
  },
  
  onError(msg) {
    console.error('Global Error:', msg);
    // 可以在这里上报错误日志
  },

  onPageNotFound(res) {
    console.warn('Page Not Found:', res);
    wx.showToast({
      title: '页面不存在，已返回首页',
      icon: 'none'
    });
    // 延时跳转避免冲突
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/index/index'
      });
    }, 1500);
  },

  globalData: {
    userInfo: null
  }
})
