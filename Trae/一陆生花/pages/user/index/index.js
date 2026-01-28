// pages/user/index/index.js
const db = require('../../../utils/db.js');

Page({
  data: {
    userInfo: null
  },

  onShow() {
    this.checkLoginStatus();
  },

  checkLoginStatus() {
    const userInfo = db.getCurrentUser();
    this.setData({ userInfo });
  },

  login() {
    // 模拟微信登录流程
    wx.showLoading({ title: '登录中...' });
    
    // 实际应调用 wx.getUserProfile，这里直接模拟
    setTimeout(() => {
      const mockUser = {
        nickName: '微信用户',
        avatarUrl: '/images/default-avatar.png',
        gender: 1,
        time: new Date().getTime()
      };
      
      db.login(mockUser);
      this.setData({ userInfo: mockUser });
      
      wx.hideLoading();
      wx.showToast({ title: '登录成功' });
    }, 1000);
  },

  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          db.logout();
          this.setData({ userInfo: null });
          wx.showToast({ title: '已退出', icon: 'none' });
        }
      }
    });
  },

  navigateTo(e) {
    const url = e.currentTarget.dataset.url;
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    if (url) {
      wx.navigateTo({ url });
    }
  },
  
  editProfile() {
    if (!this.data.userInfo) return;
    wx.navigateTo({ url: '/pages/user/profile/profile' });
  },

  showTips() {
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    wx.showToast({ title: '功能开发中', icon: 'none' });
  },

  contactService() {
    wx.makePhoneCall({
      phoneNumber: '1234567890', // 模拟客服电话
      fail: () => {
        wx.showToast({ title: '拨打失败', icon: 'none' });
      }
    });
  }
})
