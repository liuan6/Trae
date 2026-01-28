/**
 * 一陆生花小程序 - 核心数据结构定义 (Schema)
 * 此文件定义了各模块数据的标准字段结构，用于指导数据收集与Mock数据生成。
 */

// 1. 景点数据结构 (Scenic Spot)
const scenicSchema = {
  id: "string (unique id, e.g., 'scenic_001')",
  name: "string (景点名称)",
  location: {
    address: "string (详细地址)",
    latitude: "number (纬度)",
    longitude: "number (经度)"
  },
  basicInfo: {
    openTime: "string (开放时间, e.g., '08:00 - 18:00')",
    ticketPrice: "number (门票价格, 0为免费)",
    suggestedTime: "string (建议游玩时长)"
  },
  details: {
    intro: "string (简短介绍)",
    description: "string (详细描述/历史背景)",
    highlights: ["string (核心看点1)", "string (核心看点2)"]
  },
  traffic: {
    guide: "string (交通指南)",
    parking: "string (停车信息)"
  },
  media: {
    cover: "string (封面图路径)",
    images: ["string (详情图路径1)", "string (详情图路径2)"],
    video: "string (视频链接/路径)",
    vrLink: "string (VR全景链接)"
  },
  stats: {
    rating: "number (评分 0-5)",
    reviewCount: "number (评论数)"
  },
  reviews: [
    {
      user: "string",
      avatar: "string",
      content: "string",
      date: "string",
      rating: "number"
    }
  ]
};

// 2. 非遗数据结构 (ICH Project)
const ichSchema = {
  id: "string (unique id, e.g., 'ich_001')",
  name: "string (项目名称)",
  level: "string (级别: 国家级/省级/市级)",
  region: "string (申报地区)",
  inheritors: ["string (传承人姓名)"],
  content: {
    history: "string (传承历史)",
    technique: "string (技艺特点)",
    process: "string (制作工序)",
    value: "string (文化价值)"
  },
  status: {
    currentStatus: "string (存续状态)",
    protection: "string (保护措施)"
  },
  media: {
    cover: "string (封面图)",
    images: ["string"],
    video: "string",
    audio: "string"
  }
};

// 3. 旅游路线结构 (Tour Route)
const routeSchema = {
  id: "string (unique id, e.g., 'route_001')",
  name: "string (路线名称)",
  theme: "string (主题: 文化/自然/亲子)",
  duration: "string (总时长, e.g., '2天1夜')",
  budget: "string (预算范围)",
  targetAudience: "string (适宜人群)",
  schedule: [
    {
      day: 1,
      nodes: [
        {
          time: "string (时间点)",
          type: "string (spot/food/stay/transport)",
          name: "string (节点名称)",
          desc: "string (活动描述)"
        }
      ]
    }
  ],
  services: {
    dining: ["string (推荐餐厅)"],
    accommodation: ["string (推荐住宿)"],
    transport: "string (交通建议)"
  },
  media: {
    mapImage: "string (路线图)",
    sceneryImages: ["string"]
  }
};

// 4. 商品数据结构 (Product)
const productSchema = {
  id: "string (unique id, e.g., 'prod_001')",
  name: "string (商品名称)",
  category: "string (类别: food/craft/souvenir)",
  price: {
    market: "number (市场价)",
    sale: "number (优惠价)"
  },
  specs: {
    weight: "string (规格/重量)",
    material: "string (材质/成分)",
    manufacturer: "string (生产厂家)"
  },
  stock: "number (库存数量)",
  details: {
    story: "string (品牌故事)",
    desc: "string (图文详情)",
    usage: "string (使用方法)"
  },
  media: {
    mainImage: "string (主图)",
    detailImages: ["string"],
    video: "string"
  },
  stats: {
    sales: "number (销量)",
    rating: "number (评分)"
  }
};

module.exports = {
  scenicSchema,
  ichSchema,
  routeSchema,
  productSchema
};
