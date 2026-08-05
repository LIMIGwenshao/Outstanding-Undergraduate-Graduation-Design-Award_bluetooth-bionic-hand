// app.js
App({
  globalData: {
    selectedDeviceId: null,
    currentCommand: null,
    userInfo: null,
    pairedDevices: []
  },

  onLaunch() {
    console.log('App Launch');
    // 加载已配对设备
    const pairedDevices = wx.getStorageSync('pairedDevices') || [];
    this.globalData.pairedDevices = pairedDevices;
  },

  onShow() {
    console.log('App Show');
  },

  onHide() {
    console.log('App Hide');
  },

  // 添加配对设备
  addPairedDevice(device) {
    const devices = this.globalData.pairedDevices;
    if (!devices.find(d => d.deviceId === device.deviceId)) {
      devices.push(device);
      this.globalData.pairedDevices = devices;
      wx.setStorageSync('pairedDevices', devices);
    }
  },

  // 移除配对设备
  removePairedDevice(deviceId) {
    const devices = this.globalData.pairedDevices.filter(d => d.deviceId !== deviceId);
    this.globalData.pairedDevices = devices;
    wx.setStorageSync('pairedDevices', devices);
  },

  // 更新设备信息
  updateDeviceInfo(deviceId, info) {
    const devices = this.globalData.pairedDevices;
    const index = devices.findIndex(d => d.deviceId === deviceId);
    if (index !== -1) {
      devices[index] = { ...devices[index], ...info };
      this.globalData.pairedDevices = devices;
      wx.setStorageSync('pairedDevices', devices);
    }
  }
})

App({
  onLaunch() {
    wx.cloud.init({
      env: 'YOUR_CLOUD_ENV_ID' // 替换为你的云开发环境ID
    });
  }
})

