/**
 * 分享工具类
 */
const share = {
  // 默认分享配置
  defaultShare: {
    title: '一陆生花 - 探索东坑之美',
    path: '/pages/index/index',
    imageUrl: '/images/tabbar/home-active.png' // 实际上应该用一张好看的封面图
  },

  // 注入分享配置到页面
  // 在 Page.onLoad 中调用: share.apply(this)
  apply: (pageContext, customOptions = {}) => {
    const options = { ...share.defaultShare, ...customOptions };
    
    pageContext.onShareAppMessage = () => {
      return options;
    };

    pageContext.onShareTimeline = () => {
      return {
        title: options.title,
        query: options.path.split('?')[1] || '',
        imageUrl: options.imageUrl
      };
    };
  }
};

module.exports = share;
