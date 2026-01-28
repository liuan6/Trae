// pages/user/profile/profile.js
const db = require('../../../utils/db.js');

Page({
  data: {
    userInfo: null
  },

  onLoad() {
    const userInfo = db.getCurrentUser();
    this.setData({ userInfo });
  },

  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    this.setData({
      'userInfo.avatarUrl': avatarUrl
    });
  },

  onNicknameChange(e) {
    const nickName = e.detail.value;
    this.setData({
      'userInfo.nickName': nickName
    });
  },

  saveProfile() {
    wx.showLoading({ title: '保存中...' });
    setTimeout(() => {
      db.updateUser(this.data.userInfo);
      wx.hideLoading();
      wx.showToast({
        title: '保存成功',
        success: () => {
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      });
    }, 1000);
  }
})
