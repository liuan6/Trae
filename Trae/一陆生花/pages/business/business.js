// pages/business/business.js
Page({
  callPhone() {
    wx.makePhoneCall({
      phoneNumber: '0762-12345678' // 示例号码
    });
  }
})
