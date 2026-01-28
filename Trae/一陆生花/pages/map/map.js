// pages/map/map.js
const app = getApp()
const DEFAULT_LAT = 23.5; 
const DEFAULT_LNG = 115.5; 

// 模拟数据源
const SCENIC_MARKERS = [
  {
    id: 1,
    latitude: DEFAULT_LAT + 0.01,
    longitude: DEFAULT_LNG + 0.01,
    title: '共光梅园',
    type: 'scenic',
    iconPath: '/images/tabbar/map-active.png', 
    width: 30,
    height: 30,
    desc: '万亩梅园，赏花胜地，每年1月花开如雪。'
  },
  {
    id: 2,
    latitude: DEFAULT_LAT - 0.01,
    longitude: DEFAULT_LNG - 0.01,
    title: '河畔金谷',
    type: 'scenic',
    iconPath: '/images/tabbar/map-active.png',
    width: 30,
    height: 30,
    desc: '集农业观光、休闲度假为一体的综合园区。'
  }
];

const ICH_MARKERS = [
  {
    id: 101,
    latitude: DEFAULT_LAT + 0.005,
    longitude: DEFAULT_LNG - 0.005,
    title: '非遗文化馆',
    type: 'ich',
    iconPath: '/images/tabbar/community-active.png', // 使用不同图标区分
    width: 30,
    height: 30,
    desc: '展示高景、地景、擂茶等东坑非遗文化的数字展馆。'
  },
  {
    id: 102,
    latitude: DEFAULT_LAT - 0.005,
    longitude: DEFAULT_LNG + 0.005,
    title: '高景技艺传承基地',
    type: 'ich',
    iconPath: '/images/tabbar/community-active.png',
    width: 30,
    height: 30,
    desc: '国家级非物质文化遗产“高景（飘色）”传承点。'
  }
];

Page({
  data: {
    latitude: DEFAULT_LAT,
    longitude: DEFAULT_LNG,
    scale: 13,
    markers: SCENIC_MARKERS,
    selectedMarker: null,
    showIch: false, // 是否显示非遗图层
    showList: false // 是否展开列表面板
  },

  onLoad() {
    // 初始化定位
  },

  // 搜索功能
  onSearch(e) {
    const keyword = e.detail.value;
    if (!keyword) return;
    
    // 简单的本地搜索模拟
    const allMarkers = [...SCENIC_MARKERS, ...ICH_MARKERS];
    const target = allMarkers.find(m => m.title.includes(keyword));
    
    if (target) {
      this.setData({
        latitude: target.latitude,
        longitude: target.longitude,
        scale: 15,
        selectedMarker: target,
        // 如果是非遗项目，自动切换到非遗图层
        showIch: target.type === 'ich',
        markers: target.type === 'ich' ? ICH_MARKERS : SCENIC_MARKERS
      });
    } else {
      wx.showToast({ title: '未找到相关地点', icon: 'none' });
    }
  },

  // 切换图层
  toggleLayer() {
    const isIch = !this.data.showIch;
    this.setData({
      showIch: isIch,
      markers: isIch ? ICH_MARKERS : SCENIC_MARKERS,
      selectedMarker: null // 切换图层时清除选中
    });
  },

  // 切换列表面板
  toggleListPanel() {
    this.setData({ showList: !this.data.showList });
  },

  // 点击地图标记
  onMarkerTap(e) {
    const markerId = e.markerId;
    const marker = this.data.markers.find(m => m.id === markerId);
    if (marker) {
      this.setData({
        selectedMarker: marker,
        latitude: marker.latitude,
        longitude: marker.longitude
      });
    }
  },

  // 点击列表项
  onListItemTap(e) {
    const id = e.currentTarget.dataset.id;
    const marker = this.data.markers.find(m => m.id === id);
    if (marker) {
      this.setData({
        selectedMarker: marker,
        latitude: marker.latitude,
        longitude: marker.longitude,
        showList: false // 选中后收起列表
      });
    }
  },

  closeCard() {
    this.setData({ selectedMarker: null });
  },

  moveToLocation() {
    const that = this;
    wx.getLocation({
      type: 'gcj02',
      success(res) {
        that.setData({
          latitude: res.latitude,
          longitude: res.longitude,
          scale: 15
        });
      }
    });
  },

  resetMap() {
    this.setData({
      latitude: DEFAULT_LAT,
      longitude: DEFAULT_LNG,
      scale: 13,
      selectedMarker: null
    });
  },

  openNavigation() {
    if (!this.data.selectedMarker) return;
    const { latitude, longitude, title } = this.data.selectedMarker;
    wx.openLocation({
      latitude,
      longitude,
      name: title,
      scale: 18
    });
  },

  viewDetail() {
    if (!this.data.selectedMarker) return;
    // 跳转到通用详情页，传递ID和类型
    wx.navigateTo({
      url: `/pages/detail/scenic/scenic?id=${this.data.selectedMarker.id}&type=${this.data.selectedMarker.type}`
    });
  }
})
