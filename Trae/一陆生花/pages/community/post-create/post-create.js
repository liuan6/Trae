// pages/community/post-create/post-create.js
const db = require('../../../utils/db.js');

Page({
  data: {
    content: '',
    mediaList: [],
    tags: ['非遗打卡', '青梅美食', '周末去哪儿', '东坑风光', '攻略分享'],
    selectedTag: '',
    isPublishing: false
  },

  onLoad() {
    // 检查是否有草稿
    const draft = wx.getStorageSync('post_draft');
    if (draft) {
      wx.showModal({
        title: '提示',
        content: '检测到未发布的草稿，是否恢复？',
        success: (res) => {
          if (res.confirm) {
            this.setData({
              content: draft.content || '',
              selectedTag: draft.tag || ''
            });
          }
        }
      });
    }
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value });
  },

  chooseMedia() {
    wx.chooseMedia({
      count: 9 - this.data.mediaList.length,
      mediaType: ['image', 'video'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          mediaList: this.data.mediaList.concat(res.tempFiles)
        });
      }
    });
  },

  deleteMedia(e) {
    const index = e.currentTarget.dataset.index;
    const list = this.data.mediaList;
    list.splice(index, 1);
    this.setData({ mediaList: list });
  },

  selectTag(e) {
    const tag = e.currentTarget.dataset.tag;
    this.setData({
      selectedTag: this.data.selectedTag === tag ? '' : tag
    });
  },

  saveDraft() {
    wx.setStorageSync('post_draft', {
      content: this.data.content,
      tag: this.data.selectedTag,
      time: new Date().getTime()
    });
    wx.showToast({ title: '草稿已保存', icon: 'success' });
  },

  publish() {
    if (this.data.isPublishing) return;

    if (!this.data.content && this.data.mediaList.length === 0) {
      wx.showToast({ title: '内容不能为空', icon: 'none' });
      return;
    }

    // 检查用户是否登录 (可选)
    const currentUser = db.getCurrentUser();
    const userInfo = currentUser || { nickName: '游客', avatarUrl: '/images/default-avatar.png' };

    this.setData({ isPublishing: true });
    wx.showLoading({ title: '发布中...', mask: true });

    // 提取图片路径
    const images = this.data.mediaList.map(item => item.tempFilePath);

    // 构造新动态
    const newPost = {
      user: userInfo.nickName,
      avatar: userInfo.avatarUrl,
      content: this.data.content,
      images: images,
      tag: this.data.selectedTag
    };

    // 模拟上传和发布过程
    setTimeout(() => {
      db.addPost(newPost); // 写入数据库

      wx.hideLoading();
      wx.removeStorageSync('post_draft'); // 发布成功清除草稿
      
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 1500,
        success: () => {
          // 延迟跳转，确保 Toast 显示
          setTimeout(() => {
            const pages = getCurrentPages();
            if (pages.length > 1) {
              wx.navigateBack();
            } else {
              // 如果没有上一页，跳转到社区首页
              wx.switchTab({
                url: '/pages/community/community'
              });
            }
          }, 1500);
        }
      });
    }, 1500);
  },

  onShareAppMessage() {
    return {
      title: '我在一陆生花分享了精彩内容，快来看看！',
      path: '/pages/community/community'
    };
  }
})
