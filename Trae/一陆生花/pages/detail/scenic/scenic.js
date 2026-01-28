// pages/detail/scenic/scenic.js
const db = require('../../../utils/db.js');
const share = require('../../../utils/share.js');

Page({
  data: {
    info: null,
    reviews: []
  },

  onLoad(options) {
    const { id, type } = options;
    // 延迟加载以避免阻塞页面转场动画
    wx.nextTick(() => {
      this.loadData(id, type);
    });
    share.apply(this);
    this._isFirstLoad = true;
  },

  onShow() {
    // 仅在非首次加载（即从其他页面返回）时刷新评论
    // 使用 setTimeout 避免阻塞 UI 线程
    if (!this._isFirstLoad && this.data.info) {
      setTimeout(() => {
        this.loadReviews(this.data.info.id);
      }, 200);
    }
    this._isFirstLoad = false;
  },

  loadData(id, type) {
    // 模拟数据加载
    const mockData = {
      id: id,
      type: type, // 'scenic' or 'ich'
      name: type === 'ich' ? '高景（飘色）' : '共光梅园',
      level: type === 'ich' ? '国家级非遗' : 'AAAA级景区',
      basicInfo: {
        openTime: '08:00 - 18:00',
        ticketPrice: 0
      },
      details: {
        description: '这里是详细的介绍文本。共光梅园位于东坑镇，是华南地区最大的连片梅园之一...'
      },
      content: {
        history: '高景（飘色）起源于明末清初，至今已有三百多年历史...'
      },
      traffic: {
        guide: '建议自驾前往，导航搜索“共光村”。也可在县城乘坐至东坑镇的班车。'
      },
      services: {
        accommodation: ['云端民宿', '梅香客栈'],
        dining: ['农家小炒', '河畔餐厅']
      },
      media: {
        images: ['#e0e0e0', '#d0d0d0'], // 占位色块
        video: '', // 暂无视频
        cover: '#cccccc'
      },
      location: {
        latitude: 23.51,
        longitude: 115.51,
        address: '广东省河源市陆河县东坑镇'
      }
    };

    // 先设置 info，再异步加载评论，减少首屏渲染压力
    this.setData({ info: mockData }, () => {
      this.loadReviews(id);
    });
    wx.setNavigationBarTitle({ title: mockData.name });
  },

  loadReviews(id) {
    // 异步获取评论，防止 DB 操作阻塞
    setTimeout(() => {
      const reviews = db.getReviews(id);
      // 分页模拟：只显示最近的 20 条
      const limitedReviews = reviews.slice(0, 20);
      
      const formattedReviews = limitedReviews.map(r => {
        const date = new Date(r.time);
        return {
          ...r,
          timeStr: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
        };
      });
      
      // 只有当数据有变化时才 setData
      if (JSON.stringify(this.data.reviews) !== JSON.stringify(formattedReviews)) {
         this.setData({ reviews: formattedReviews });
      }
    }, 50);
  },

  openLocation() {
    const { latitude, longitude, name, address } = this.data.info.location;
    wx.openLocation({
      latitude,
      longitude,
      name,
      address,
      scale: 18
    });
  },

  goCheckIn() {
    const { id, type } = this.data.info;
    wx.navigateTo({
      url: `/pages/common/review-editor/review-editor?id=${id}&type=${type}`
    });
  }
})
