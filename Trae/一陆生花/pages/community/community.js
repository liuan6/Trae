// pages/community/community.js
const db = require('../../utils/db.js');
const share = require('../../utils/share.js');

Page({
  data: {
    activeTab: 0,
    posts: [],
    pageSize: 10,
    hasMore: true
  },

  onLoad() {
    share.apply(this, {
      title: '来看看大家都在分享什么',
      path: '/pages/community/community'
    });
    this.loadPosts(true);
  },

  onShow() {
    // 每次显示页面时，重新加载当前已显示数量的数据，以更新状态（点赞、评论数）
    // 避免重置滚动条
    this.reloadCurrent();
  },

  onReachBottom() {
    if (this.data.hasMore) {
      this.loadPosts(false);
    }
  },

  loadPosts(reset = false) {
    const allPosts = db.getPosts();
    const currentUser = db.getCurrentUser();
    const userId = currentUser ? currentUser.nickName : null;

    let currentLen = reset ? 0 : this.data.posts.length;
    const { pageSize } = this.data;
    
    // 获取下一页数据
    const nextPosts = allPosts.slice(currentLen, currentLen + pageSize);
    
    if (nextPosts.length === 0) {
      this.setData({ hasMore: false });
      return;
    }

    const formattedNext = this.formatPosts(nextPosts, userId);

    if (reset) {
      this.setData({ 
        posts: formattedNext,
        hasMore: allPosts.length > pageSize
      });
    } else {
      this.setData({
        posts: this.data.posts.concat(formattedNext),
        hasMore: allPosts.length > (currentLen + pageSize)
      });
    }
  },

  reloadCurrent() {
    // 重新加载当前列表长度的数据（用于更新状态）
    const allPosts = db.getPosts();
    const currentUser = db.getCurrentUser();
    const userId = currentUser ? currentUser.nickName : null;

    const currentLen = this.data.posts.length || this.data.pageSize;
    // 如果当前没有数据（比如首次加载或被清空），至少加载一页
    const limit = Math.max(currentLen, this.data.pageSize);
    
    const postsToLoad = allPosts.slice(0, limit);
    const formatted = this.formatPosts(postsToLoad, userId);
    
    this.setData({
      posts: formatted,
      hasMore: allPosts.length > limit
    });
  },

  formatPosts(posts, userId) {
    return posts.map(post => {
      const date = new Date(post.time);
      const now = new Date();
      let timeStr = '';
      const diff = (now - date) / 1000;
      
      if (diff < 60) timeStr = '刚刚';
      else if (diff < 3600) timeStr = Math.floor(diff / 60) + '分钟前';
      else if (diff < 86400) timeStr = Math.floor(diff / 3600) + '小时前';
      else timeStr = `${date.getMonth() + 1}月${date.getDate()}日`;

      const isLiked = userId && post.likedBy && post.likedBy.includes(userId);

      return { ...post, timeStr, isLiked };
    });
  },

  switchTab(e) {
    const id = parseInt(e.currentTarget.dataset.id);
    this.setData({ activeTab: id });
  },

  likePost(e) {
    const currentUser = db.getCurrentUser();
    if (!currentUser) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }

    const id = e.currentTarget.dataset.id;
    const userId = currentUser.nickName;
    
    const success = db.toggleLike(id, null, userId);
    if (success) {
      wx.vibrateShort();
      
      // 局部更新，避免全量 setData 导致卡顿
      const index = this.data.posts.findIndex(p => p.id === id);
      if (index > -1) {
        const post = this.data.posts[index];
        const newIsLiked = !post.isLiked;
        const newLikes = newIsLiked ? (post.likes + 1) : Math.max(0, post.likes - 1);
        
        this.setData({
          [`posts[${index}].isLiked`]: newIsLiked,
          [`posts[${index}].likes`]: newLikes
        });
      }
    }
  },

  createPost() {
    wx.navigateTo({
      url: '/pages/community/post-create/post-create'
    });
  },

  viewPostDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/community/post-detail/post-detail?id=${id}`
    });
  }
})
