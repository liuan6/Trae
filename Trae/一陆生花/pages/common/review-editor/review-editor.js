// pages/common/review-editor/review-editor.js
const db = require('../../../utils/db.js');

Page({
  data: {
    targetId: null,
    type: '', // 'scenic' | 'ich'
    content: '',
    images: []
  },

  onLoad(options) {
    const { id, type } = options;
    this.setData({ targetId: id, type });
  },

  onInput(e) {
    this.setData({ content: e.detail.value });
  },

  chooseImage() {
    wx.chooseMedia({
      count: 3 - this.data.images.length,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const paths = res.tempFiles.map(f => f.tempFilePath);
        this.setData({
          images: this.data.images.concat(paths)
        });
      }
    });
  },

  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({ images });
  },

  submit() {
    if (!this.data.content.trim() && this.data.images.length === 0) {
      wx.showToast({ title: '内容不能为空', icon: 'none' });
      return;
    }

    const currentUser = db.getCurrentUser();
    if (!currentUser) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      setTimeout(() => {
        wx.switchTab({ url: '/pages/user/index/index' });
      }, 1000);
      return;
    }

    wx.showLoading({ title: '发布中...' });

    setTimeout(() => {
      db.addReview({
        targetId: this.data.targetId,
        type: this.data.type,
        user: currentUser.nickName,
        avatar: currentUser.avatarUrl,
        content: this.data.content,
        images: this.data.images
      });

      wx.hideLoading();
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        success: () => {
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      });
    }, 1000);
  }
})
