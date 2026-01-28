// pages/community/post-detail/post-detail.js
const db = require('../../../utils/db.js');

Page({
  data: {
    post: null,
    inputValue: '',
    inputFocus: false,
    replyTo: '',
    replyCommentId: null
  },

  onLoad(options) {
    const { id } = options;
    if (id) {
      this.loadPost(id);
    }
  },

  onShow() {
    // 每次显示时刷新数据，以防从其他页面（如登录）返回
    if (this.data.post) {
      // 优化：不全量重新加载，仅刷新状态（如果需要）
      // 但详情页数据量通常不大，loadPost 的开销可以接受
      this.loadPost(this.data.post.id);
    }
  },

  loadPost(id) {
    const post = db.getPostById(id);
    if (post) {
      const currentUser = db.getCurrentUser();
      const userId = currentUser ? currentUser.nickName : null;

      // Format time
      const date = new Date(post.time);
      const now = new Date();
      let timeStr = '';
      const diff = (now - date) / 1000;
      
      if (diff < 60) timeStr = '刚刚';
      else if (diff < 3600) timeStr = Math.floor(diff / 60) + '分钟前';
      else if (diff < 86400) timeStr = Math.floor(diff / 3600) + '小时前';
      else timeStr = `${date.getMonth() + 1}月${date.getDate()}日`;
      
      post.timeStr = timeStr;
      post.isLiked = userId && post.likedBy && post.likedBy.includes(userId);

      // Format comments time & like status
      if (post.comments) {
        post.comments = post.comments.map(c => {
          const cDate = new Date(c.time);
          c.timeStr = `${cDate.getMonth() + 1}-${cDate.getDate()} ${cDate.getHours()}:${cDate.getMinutes()}`;
          c.isLiked = userId && c.likedBy && c.likedBy.includes(userId);
          return c;
        });
      }

      this.setData({ post });
    }
  },

  likePost() {
    const currentUser = db.getCurrentUser();
    if (!currentUser) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    const userId = currentUser.nickName;

    const success = db.toggleLike(this.data.post.id, null, userId);
    if (success) {
      wx.vibrateShort();
      
      // 局部更新：只更新点赞数和状态
      const newIsLiked = !this.data.post.isLiked;
      const newLikes = newIsLiked ? (this.data.post.likes + 1) : Math.max(0, this.data.post.likes - 1);
      
      this.setData({
        'post.isLiked': newIsLiked,
        'post.likes': newLikes
      });
    }
  },

  likeComment(e) {
    const currentUser = db.getCurrentUser();
    if (!currentUser) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    const userId = currentUser.nickName;

    const commentId = e.currentTarget.dataset.id;
    const success = db.toggleLike(this.data.post.id, commentId, userId);
    if (success) {
      wx.vibrateShort();
      
      // 局部更新评论状态
      const index = this.data.post.comments.findIndex(c => c.id === commentId);
      if (index > -1) {
        const comment = this.data.post.comments[index];
        const newIsLiked = !comment.isLiked;
        const newLikes = newIsLiked ? (comment.likes + 1) : Math.max(0, comment.likes - 1);
        
        this.setData({
          [`post.comments[${index}].isLiked`]: newIsLiked,
          [`post.comments[${index}].likes`]: newLikes
        });
      }
    }
  },

  showReplyInput(e) {
    const { id, user } = e.currentTarget.dataset;
    this.setData({
      replyCommentId: id,
      replyTo: user,
      inputFocus: true
    });
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  onBlur() {
    // Delay blur to allow tap on send button
    setTimeout(() => {
      this.setData({ inputFocus: false });
    }, 200);
  },

  sendComment() {
    if (!this.data.inputValue.trim()) {
      wx.showToast({ title: '内容不能为空', icon: 'none' });
      return;
    }

    const currentUser = db.getCurrentUser();
    const user = currentUser ? currentUser.nickName : '游客';

    if (this.data.replyCommentId) {
      // Reply
      const success = db.addReply(this.data.post.id, this.data.replyCommentId, {
        user: user,
        content: this.data.inputValue
      });
      if (success) wx.showToast({ title: '回复成功', icon: 'success' });
    } else {
      // Comment
      const newComment = db.addComment(this.data.post.id, {
        user: user,
        content: this.data.inputValue
      });
      if (newComment) wx.showToast({ title: '评论成功', icon: 'success' });
    }

    this.setData({
      inputValue: '',
      replyCommentId: null,
      replyTo: ''
    });
    this.loadPost(this.data.post.id);
  }
})
