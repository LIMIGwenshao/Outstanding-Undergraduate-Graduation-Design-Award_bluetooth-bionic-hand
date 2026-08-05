Page({
  data: {
    functionOptions: ['抓握', '分指', '对指', '镜像', '组合', '按摩'],
    selectedFunction: '抓握',
    fingerOptions: ['拇指', '食指', '中指', '无名指', '小指'],
    selectedFinger: '拇指',
    timeValue: 5,
    strengthValue: 1,
    deviceModel: '型号ABC',
    connectionStatus: '已连接',
    batteryLevel: 100,
    customPlans: [], // 存储自选计划列表
    devices: [] // 存储已配对的设备列表
  },

  onLoad: function() {
    this.loadCustomPlans(); // 加载自选计划
    this.loadPairedDevices(); // 加载已配对设备
  },

  // 加载已配对设备
  loadPairedDevices: function() {
    const devices = wx.getStorageSync('pairedDevices') || [];
    this.setData({ devices });
  },

  // 跳转到遥控器页面
  goToRemote: function(e) {
    const deviceId = e.currentTarget.dataset.deviceId;
    wx.switchTab({
      url: '/pages/index/index',
      success: () => {
        // 通过全局事件通信，通知遥控器页面连接指定设备
        getApp().globalData.selectedDeviceId = deviceId;
      }
    });
  },

  // 添加新设备
  addNewDevice: function() {
    wx.navigateTo({
      url: '/pages/deviceAdd/deviceAdd'
    });
  },

  // 删除设备
  deleteDevice: function(e) {
    const deviceId = e.currentTarget.dataset.deviceId;
    let devices = wx.getStorageSync('pairedDevices') || [];
    devices = devices.filter(d => d.deviceId !== deviceId);
    wx.setStorageSync('pairedDevices', devices);
    this.loadPairedDevices();
  },

  loadCustomPlans: function() {
    const plans = wx.getStorageSync('customPlans') || [];
    this.setData({ customPlans: plans });
  },

  onFunctionChange: function(e) {
    this.setData({
      selectedFunction: this.data.functionOptions[e.detail.value]
    });
  },

  onFingerChange: function(e) {
    this.setData({
      selectedFinger: this.data.fingerOptions[e.detail.value]
    });
  },

  increaseTime: function() {
    if (this.data.timeValue < 40) {
      this.setData({
        timeValue: this.data.timeValue + 5
      });
    }
  },

  decreaseTime: function() {
    if (this.data.timeValue > 5) {
      this.setData({
        timeValue: this.data.timeValue - 5
      });
    }
  },

  increaseStrength: function() {
    if (this.data.strengthValue < 5) {
      this.setData({
        strengthValue: this.data.strengthValue + 1
      });
    }
  },

  decreaseStrength: function() {
    if (this.data.strengthValue > 1) {
      this.setData({
        strengthValue: this.data.strengthValue - 1
      });
    }
  },

  startPause: function() {
    // 发送命令到遥控器页面
    const command = {
      function: this.data.selectedFunction,
      finger: this.data.selectedFinger,
      time: this.data.timeValue,
      strength: this.data.strengthValue
    };
    
    // 通过全局事件通信发送命令
    getApp().globalData.currentCommand = command;
    
    wx.showToast({
      title: '命令已发送',
      icon: 'success'
    });
  },

  navigateToPlanConfig: function(e) {
    const planIndex = e.currentTarget.dataset.index;
    wx.navigateTo({
      url: `/pages/planConfig/planConfig?index=${planIndex}`
    });
  },

  addNewPlan: function() {
    wx.navigateTo({
      url: '/pages/planConfig/planConfig'
    });
  },

  deletePlan: function(e) {
    const index = e.currentTarget.dataset.index;
    let customPlans = wx.getStorageSync('customPlans') || [];
    customPlans.splice(index, 1);
    wx.setStorageSync('customPlans', customPlans);
    this.loadCustomPlans();
  },

  onShow: function() {
    this.loadCustomPlans();
    this.loadPairedDevices();
  }
});
