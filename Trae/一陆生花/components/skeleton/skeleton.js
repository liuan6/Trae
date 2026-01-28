// components/skeleton/skeleton.js
Component({
  properties: {
    animate: {
      type: Boolean,
      value: true
    },
    // 简单的配置行数，默认3行
    rowCount: {
      type: Number,
      value: 3
    }
  },

  data: {
    rows: []
  },

  lifetimes: {
    attached() {
      this.generateRows();
    }
  },

  methods: {
    generateRows() {
      const rows = [];
      for (let i = 0; i < this.data.rowCount; i++) {
        rows.push({
          width: i === this.data.rowCount - 1 ? '60%' : '100%',
          height: '32rpx',
          marginBottom: '24rpx'
        });
      }
      this.setData({ rows });
    }
  }
})
