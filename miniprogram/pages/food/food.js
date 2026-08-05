// pages/faxianDetail/faxianDetail.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    recipes: [
      {
        id: 1,
        title: '营养早餐',
        image: '/images/food/breakfast.jpg',
        description: '健康营养的早餐搭配建议',
        tags: ['早餐', '营养', '健康']
      },
      {
        id: 2,
        title: '康复餐食',
        image: '/images/food/recovery.jpg',
        description: '适合康复期的营养餐食',
        tags: ['康复', '营养', '健康']
      },
      {
        id: 3,
        title: '养生食谱',
        image: '/images/food/health.jpg',
        description: '传统养生食谱推荐',
        tags: ['养生', '传统', '健康']
      }
    ],
    currentTab: 0,
    tabs: ['推荐', '早餐', '午餐', '晚餐', '加餐']
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(e) {
    if (e.from === 'button') {
      const id = e.target.dataset.id
      return {
        title: this.data.recipes.find(r => r.id === id).title,
        path: `/pages/foodDetail/foodDetail?id=${id}`
      }
    }
    return {
      title: '健康食谱推荐',
      path: '/pages/food/food'
    }
  },

  // 切换标签
  switchTab(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      currentTab: index
    })
    // 根据标签加载不同的食谱
    this.loadRecipesByTab(index)
  },

  // 根据标签加载食谱
  loadRecipesByTab(tabIndex) {
    // 这里可以根据标签从服务器加载不同的食谱
    // 目前使用模拟数据
    console.log('加载标签:', this.data.tabs[tabIndex], '的食谱')
  },

  // 查看食谱详情
  viewRecipe(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/foodDetail/foodDetail?id=${id}`
    })
  },

  // 收藏食谱
  toggleFavorite(e) {
    const id = e.currentTarget.dataset.id
    // 这里可以添加收藏逻辑
    wx.showToast({
      title: '收藏成功',
      icon: 'success'
    })
  }
})