Page({
  data: {
    planName: '',
    functionOptions: ['抓握', '分指', '镜像', '对指'],
    selectedFunction: '抓握',
    timeOptions: ['10', '20', '30', '40', '50', '60', '70', '80', '90', '100'],
    selectedTime: '10',
    thresholdOptions: [1, 2, 3, 4, 5],
    selectedThreshold: 1,
    repeatOptions: [1, 2, 3, 4, 5],
    selectedRepeat: 1,
    durationOptions: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
    selectedDuration: 10,
  },

  onPlanNameInput: function(e) {
    this.setData({
      planName: e.detail.value
    });
  },

  onFunctionChange: function(e) {
    this.setData({
      selectedFunction: this.data.functionOptions[e.detail.value]
    });
  },

  onTimeChange: function(e) {
    this.setData({
      selectedTime: this.data.timeOptions[e.detail.value]
    });
  },

  onThresholdChange: function(e) {
    this.setData({
      selectedThreshold: this.data.thresholdOptions[e.detail.value]
    });
  },

  onRepeatChange: function(e) {
    this.setData({
      selectedRepeat: this.data.repeatOptions[e.detail.value]
    });
  },

  onDurationChange: function(e) {
    this.setData({
      selectedDuration: this.data.durationOptions[e.detail.value]
    });
  },

  savePlan: function() {
    const newPlan = {
      name: this.data.planName,
      function: this.data.selectedFunction,
      time: this.data.selectedTime,
      threshold: this.data.selectedThreshold,
      repeat: this.data.selectedRepeat,
      duration: this.data.selectedDuration
    };

    let customPlans = wx.getStorageSync('customPlans') || [];
    customPlans.push(newPlan);
    wx.setStorageSync('customPlans', customPlans);

    // 保存后更新主页面的计划显示
    const pages = getCurrentPages();
    const prevPage = pages[pages.length - 2]; // 获取上一个页面
    prevPage.loadCustomPlans(); // 调用上一个页面的方法来加载计划

    wx.navigateBack(); // 返回上一个页面
  }
});
