Page({

  /**
   * 页面的初始数据
   */
  data: {
    articles: [
      {
        id: 1,
        title: '智能家居使用指南',
        image: '/images/discover/guide.jpg',
        description: '了解如何更好地使用智能家居设备',
        date: '2024-04-10'
      },
      {
        id: 2,
        title: '康复训练技巧',
        image: '/images/discover/training.jpg',
        description: '专业的康复训练方法分享',
        date: '2024-04-09'
      },
      {
        id: 3,
        title: '设备保养维护',
        image: '/images/discover/maintenance.jpg',
        description: '延长设备使用寿命的秘诀',
        date: '2024-04-08'
      }
    ],
    userInfo: null,
    hasUserInfo: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 获取用户信息
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: (res) => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    // 模拟刷新数据
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '智能家居助手',
      path: '/pages/index/index'
    }
  },

  // 跳转到文章详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/faxianDetail/faxianDetail?id=${id}`
    })
  }
})