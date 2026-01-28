/**
 * 本地模拟数据库
 * 使用 wx.setStorageSync / wx.getStorageSync 实现数据的持久化存储
 */

const DB_KEYS = {
  POSTS: 'db_posts',
  USERS: 'db_users',
  ORDERS: 'db_orders',
  CURRENT_USER: 'db_current_user',
  CART: 'db_cart',
  REVIEWS: 'db_reviews'
};

// 初始化默认数据
const initData = () => {
  const posts = wx.getStorageSync(DB_KEYS.POSTS);
  if (!posts) {
    const defaultPosts = [
      { 
        id: 1, 
        user: '梅乡小妹', 
        avatar: '/images/default-avatar.png',
        time: new Date().getTime() - 7200000, 
        content: '今天的共光梅园太美了！满山遍野的梅花，仿佛置身仙境。推荐大家一定要去观景台打卡！', 
        images: ['/images/tabbar/home-active.png', '/images/tabbar/map-active.png'], 
        likes: 128, 
        likedBy: [], // 用户ID列表
        comments: [
          { id: 101, user: '游客A', content: '太美了！想去！', time: new Date().getTime() - 3600000, likes: 0, likedBy: [], replies: [] }
        ]
      },
      { 
        id: 2, 
        user: '非遗守护者', 
        avatar: '/images/default-avatar.png',
        time: new Date().getTime() - 18000000, 
        content: '参观了非遗文化馆，被高景（飘色）的精湛技艺深深震撼。希望能有更多人了解我们的传统文化。', 
        images: ['/images/tabbar/community-active.png'], 
        likes: 86, 
        likedBy: [],
        comments: [] 
      }
    ];
    wx.setStorageSync(DB_KEYS.POSTS, defaultPosts);
  }

  if (!wx.getStorageSync(DB_KEYS.ORDERS)) wx.setStorageSync(DB_KEYS.ORDERS, []);
  if (!wx.getStorageSync(DB_KEYS.CART)) wx.setStorageSync(DB_KEYS.CART, []);
  if (!wx.getStorageSync(DB_KEYS.REVIEWS)) wx.setStorageSync(DB_KEYS.REVIEWS, []);
};

const db = {
  init: initData,

  // --- Posts ---
  getPosts: () => {
    return wx.getStorageSync(DB_KEYS.POSTS) || [];
  },
  
  getPostById: (id) => {
    const posts = db.getPosts();
    return posts.find(p => p.id == id) || null;
  },

  addPost: (post) => {
    const posts = db.getPosts();
    const newPost = {
      id: new Date().getTime(),
      time: new Date().getTime(),
      likes: 0,
      likedBy: [],
      comments: [],
      ...post
    };
    posts.unshift(newPost);
    wx.setStorageSync(DB_KEYS.POSTS, posts);
    return newPost;
  },

  addComment: (postId, comment) => {
    const posts = db.getPosts();
    const postIndex = posts.findIndex(p => p.id == postId);
    if (postIndex > -1) {
      const newComment = {
        id: new Date().getTime(),
        time: new Date().getTime(),
        likes: 0,
        likedBy: [],
        replies: [],
        ...comment
      };
      if (!posts[postIndex].comments) posts[postIndex].comments = [];
      posts[postIndex].comments.unshift(newComment);
      wx.setStorageSync(DB_KEYS.POSTS, posts);
      return newComment;
    }
    return null;
  },

  addReply: (postId, commentId, reply) => {
    const posts = db.getPosts();
    const post = posts.find(p => p.id == postId);
    if (post && post.comments) {
      const comment = post.comments.find(c => c.id == commentId);
      if (comment) {
        if (!comment.replies) comment.replies = [];
        comment.replies.push({
          id: new Date().getTime(),
          time: new Date().getTime(),
          ...reply
        });
        wx.setStorageSync(DB_KEYS.POSTS, posts);
        return true;
      }
    }
    return false;
  },

  toggleLike: (postId, commentId = null, userId) => {
    if (!userId) return false;

    const posts = db.getPosts();
    const post = posts.find(p => p.id == postId);
    
    if (post) {
      if (commentId) {
        // Comment like
        const comment = post.comments.find(c => c.id == commentId);
        if (comment) {
          if (!comment.likedBy) comment.likedBy = [];
          
          const index = comment.likedBy.indexOf(userId);
          if (index > -1) {
            // Unlike
            comment.likedBy.splice(index, 1);
            comment.likes = Math.max(0, (comment.likes || 1) - 1);
          } else {
            // Like
            comment.likedBy.push(userId);
            comment.likes = (comment.likes || 0) + 1;
          }
        }
      } else {
        // Post like
        if (!post.likedBy) post.likedBy = [];
        
        const index = post.likedBy.indexOf(userId);
        if (index > -1) {
          // Unlike
          post.likedBy.splice(index, 1);
          post.likes = Math.max(0, (post.likes || 1) - 1);
        } else {
          // Like
          post.likedBy.push(userId);
          post.likes = (post.likes || 0) + 1;
        }
      }
      wx.setStorageSync(DB_KEYS.POSTS, posts);
      return true;
    }
    return false;
  },

  // --- User ---
  getCurrentUser: () => {
    return wx.getStorageSync(DB_KEYS.CURRENT_USER) || null;
  },

  login: (userInfo) => {
    wx.setStorageSync(DB_KEYS.CURRENT_USER, userInfo);
    return userInfo;
  },

  updateUser: (userInfo) => {
    const current = db.getCurrentUser();
    const updated = { ...current, ...userInfo };
    wx.setStorageSync(DB_KEYS.CURRENT_USER, updated);
    return updated;
  },

  logout: () => {
    wx.removeStorageSync(DB_KEYS.CURRENT_USER);
  },

  // --- Cart ---
  getCart: () => {
    return wx.getStorageSync(DB_KEYS.CART) || [];
  },

  addToCart: (item) => {
    const cart = db.getCart();
    // Check if same product & spec exists
    const existing = cart.find(i => i.productId === item.productId && i.spec === item.spec);
    if (existing) {
      existing.count += item.count;
    } else {
      cart.push({ ...item, selected: true }); // Default selected
    }
    wx.setStorageSync(DB_KEYS.CART, cart);
  },

  updateCartItem: (productId, spec, updates) => {
    let cart = db.getCart();
    const index = cart.findIndex(i => i.productId === productId && i.spec === spec);
    if (index > -1) {
      if (updates.count === 0) {
        cart.splice(index, 1); // Remove
      } else {
        cart[index] = { ...cart[index], ...updates };
      }
      wx.setStorageSync(DB_KEYS.CART, cart);
    }
  },

  removeFromCart: (items) => {
    // items: [{productId, spec}]
    let cart = db.getCart();
    cart = cart.filter(c => !items.some(i => i.productId === c.productId && i.spec === c.spec));
    wx.setStorageSync(DB_KEYS.CART, cart);
  },

  clearCart: () => { // Used after checkout
    let cart = db.getCart();
    cart = cart.filter(c => !c.selected); // Remove selected items
    wx.setStorageSync(DB_KEYS.CART, cart);
  },

  // --- Orders ---
  getOrders: () => {
    const allOrders = wx.getStorageSync(DB_KEYS.ORDERS) || [];
    return allOrders.sort((a, b) => b.createTime - a.createTime);
  },

  createOrder: (orderData) => {
    const orders = db.getOrders();
    // Logistics mock
    const logistics = {
      company: '顺丰速运',
      trackingNo: 'SF' + new Date().getTime(),
      status: '已发货',
      traces: [
        { time: new Date().getTime(), status: '已发货', desc: '包裹正在等待揽收' },
        { time: new Date().getTime() - 3600000, status: '已下单', desc: '商品已下单' }
      ]
    };

    // Support single item or multiple items (from cart)
    const items = orderData.items || [{
      productName: orderData.productName,
      spec: orderData.spec,
      price: orderData.price,
      image: orderData.image,
      count: orderData.count || 1
    }];

    const newOrder = {
      id: 'ORD' + new Date().getTime(),
      createTime: new Date().getTime(),
      status: 'PAID',
      items: items,
      totalAmount: orderData.totalAmount || items.reduce((sum, i) => sum + i.price * i.count, 0),
      paymentMethod: orderData.paymentMethod,
      logistics: logistics
    };
    orders.unshift(newOrder);
    wx.setStorageSync(DB_KEYS.ORDERS, orders);
    return newOrder;
  },

  // --- Reviews (Check-in) ---
  getReviews: (targetId) => {
    const reviews = wx.getStorageSync(DB_KEYS.REVIEWS) || [];
    return reviews.filter(r => r.targetId == targetId).sort((a, b) => b.time - a.time);
  },

  addReview: (review) => {
    const reviews = wx.getStorageSync(DB_KEYS.REVIEWS) || [];
    const newReview = {
      id: new Date().getTime(),
      time: new Date().getTime(),
      likes: 0,
      ...review
    };
    reviews.unshift(newReview);
    wx.setStorageSync(DB_KEYS.REVIEWS, reviews);
    return newReview;
  }
};

module.exports = db;
