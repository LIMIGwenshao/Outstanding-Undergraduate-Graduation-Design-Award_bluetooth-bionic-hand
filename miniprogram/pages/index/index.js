// pages/index/index.js
const SERVICE_UUID = "836662E0-B174-11EC-B909-0242AC120002"; // 设备的服务 UUID
const NOTIFY_CHARACTERISTIC_UUID = "836662E2-B174-11EC-B909-0242AC120002"; // 通知特征值
const WRITE_CHARACTERISTIC_UUID = "836662E1-B174-11EC-B909-0242AC120002"; // 写入特征值

class CRC16 {
  constructor() {
      this.auchCRCHi = [
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41,
        0x00, 0xC1, 0x81, 0x40, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0,
        0x80, 0x41, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1, 0x81, 0x40,
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1,
        0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0, 0x80, 0x41,
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1,
        0x81, 0x40, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41,
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x00, 0xC1, 0x81, 0x40,
        0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1,
        0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1, 0x81, 0x40,
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x00, 0xC1, 0x81, 0x40,
        0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0,
        0x80, 0x41, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1, 0x81, 0x40,
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41,
        0x00, 0xC1, 0x81, 0x40, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41,
        0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40, 0x00, 0xC1, 0x81, 0x40,
        0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0, 0x80, 0x41, 0x00, 0xC1,
        0x81, 0x40, 0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41,
        0x00, 0xC1, 0x81, 0x40, 0x01, 0xC0, 0x80, 0x41, 0x01, 0xC0,
        0x80, 0x41, 0x00, 0xC1, 0x81, 0x40
      ]; // ✅ 确保完整 (此处仅示例，完整表需补全)

      this.auchCRCLo = [
        0x00, 0xC0, 0xC1, 0x01, 0xC3, 0x03, 0x02, 0xC2, 0xC6, 0x06,
        0x07, 0xC7, 0x05, 0xC5, 0xC4, 0x04, 0xCC, 0x0C, 0x0D, 0xCD,
        0x0F, 0xCF, 0xCE, 0x0E, 0x0A, 0xCA, 0xCB, 0x0B, 0xC9, 0x09,
        0x08, 0xC8, 0xD8, 0x18, 0x19, 0xD9, 0x1B, 0xDB, 0xDA, 0x1A,
        0x1E, 0xDE, 0xDF, 0x1F, 0xDD, 0x1D, 0x1C, 0xDC, 0x14, 0xD4,
        0xD5, 0x15, 0xD7, 0x17, 0x16, 0xD6, 0xD2, 0x12, 0x13, 0xD3,
        0x11, 0xD1, 0xD0, 0x10, 0xF0, 0x30, 0x31, 0xF1, 0x33, 0xF3,
        0xF2, 0x32, 0x36, 0xF6, 0xF7, 0x37, 0xF5, 0x35, 0x34, 0xF4,
        0x3C, 0xFC, 0xFD, 0x3D, 0xFF, 0x3F, 0x3E, 0xFE, 0xFA, 0x3A,
        0x3B, 0xFB, 0x39, 0xF9, 0xF8, 0x38, 0x28, 0xE8, 0xE9, 0x29,
        0xEB, 0x2B, 0x2A, 0xEA, 0xEE, 0x2E, 0x2F, 0xEF, 0x2D, 0xED,
        0xEC, 0x2C, 0xE4, 0x24, 0x25, 0xE5, 0x27, 0xE7, 0xE6, 0x26,
        0x22, 0xE2, 0xE3, 0x23, 0xE1, 0x21, 0x20, 0xE0, 0xA0, 0x60,
        0x61, 0xA1, 0x63, 0xA3, 0xA2, 0x62, 0x66, 0xA6, 0xA7, 0x67,
        0xA5, 0x65, 0x64, 0xA4, 0x6C, 0xAC, 0xAD, 0x6D, 0xAF, 0x6F,
        0x6E, 0xAE, 0xAA, 0x6A, 0x6B, 0xAB, 0x69, 0xA9, 0xA8, 0x68,
        0x78, 0xB8, 0xB9, 0x79, 0xBB, 0x7B, 0x7A, 0xBA, 0xBE, 0x7E,
        0x7F, 0xBF, 0x7D, 0xBD, 0xBC, 0x7C, 0xB4, 0x74, 0x75, 0xB5,
        0x77, 0xB7, 0xB6, 0x76, 0x72, 0xB2, 0xB3, 0x73, 0xB1, 0x71,
        0x70, 0xB0, 0x50, 0x90, 0x91, 0x51, 0x93, 0x53, 0x52, 0x92,
        0x96, 0x56, 0x57, 0x97, 0x55, 0x95, 0x94, 0x54, 0x9C, 0x5C,
        0x5D, 0x9D, 0x5F, 0x9F, 0x9E, 0x5E, 0x5A, 0x9A, 0x9B, 0x5B,
        0x99, 0x59, 0x58, 0x98, 0x88, 0x48, 0x49, 0x89, 0x4B, 0x8B,
        0x8A, 0x4A, 0x4E, 0x8E, 0x8F, 0x4F, 0x8D, 0x4D, 0x4C, 0x8C,
        0x44, 0x84, 0x85, 0x45, 0x87, 0x47, 0x46, 0x86, 0x82, 0x42,
        0x43, 0x83, 0x41, 0x81, 0x80, 0x40
      ]; // ✅ 确保完整 (此处仅示例，完整表需补全)
  }

  // 计算 CRC16 校验码
  generateCRC16CheckCode(data) {
      if (!(data instanceof Uint8Array)) {
          console.error("❌ CRC16 计算失败: 传入数据格式错误，必须是 Uint8Array");
          return 0;
      }

      let uchCRCHi = 0xFF;
      let uchCRCLo = 0xFF;

      for (let i = 0; i < data.length; i++) {
          let uIndex = uchCRCLo ^ data[i];
          uchCRCLo = (uchCRCHi ^ this.auchCRCHi[uIndex]) & 0xFF;
          uchCRCHi = this.auchCRCLo[uIndex];
      }

      return ((uchCRCHi << 8) | uchCRCLo) & 0xFFFF;
  }
}

// ✅ 实例化 CRC16 计算类
const crc16 = new CRC16();

Page({
  data: {
    devices: [],
    connected: false,
    connectedDeviceId: "",
    connectedDeviceName: "",
    sendText: "",
    logs: [],
    decodedResult: null,
    bleBuffer: []
  },

  addLog(msg) {
    const newLogs = this.data.logs.concat(msg);
    this.setData({ logs: newLogs });
    console.log(msg);
  },

  sendFixedCommand(hexCommand, hexData = "") {
    const commandCode = parseInt(hexCommand, 16);
    const packet = this.buildCommand(commandCode, hexData);
    if (!packet) {
      wx.showToast({ title: '数据包构造失败', icon: 'none' });
      return;
    }
  
    wx.writeBLECharacteristicValue({
      deviceId: this.data.connectedDeviceId,
      serviceId: SERVICE_UUID,
      characteristicId: WRITE_CHARACTERISTIC_UUID,
      value: packet.buffer,
      success: () => {
        this.addLog(`✅ 自动指令 ${hexCommand} 发送成功 (HEX): ${this.arrayBufferToHex(packet)}`);
      },
      fail: (err) => {
        this.addLog("❌ 自动指令发送失败: " + err.errMsg);
      }
    });
  },
  
  handleSendE000() { this.sendFixedCommand("E000"); },
  handleSendE100() { this.sendFixedCommand("E100"); },
  stop() { this.sendFixedCommand("E400"); },
  handleStartDevice() {
    const hexCommand = "E502"; // E5 02
    const hexData = "025802030100010001"; // 9字节数据
  
    this.sendFixedCommand(hexCommand, hexData);
  },
  handleHold() {
    const hexCommand = "D300"; // E5 02
    const hexData = "FF01"; // 9字节数据
  
    this.sendFixedCommand(hexCommand, hexData);
  },
  handleFree() {
    const hexCommand = "D400"; // E5 02
    const hexData = "FF"; // 9字节数据
  
    this.sendFixedCommand(hexCommand, hexData);
  },
  handleEight() {
    const hexCommand = "E502"; // E5 02
    const hexData = "01F401020000010101"; // 9字节数据
  
    this.sendFixedCommand(hexCommand, hexData);
  },
  handleReStartDevice() {
    const hexCommand = "E600"; // E5 02
    const hexData = "01"; // 9字节数据
  
    this.sendFixedCommand(hexCommand, hexData);
  },
  
  // 工具函数：将数值转为小端 hex 字符串
  numberToHexLE(num, bytes = 4) {
    const hex = [];
    for (let i = 0; i < bytes; i++) {
      hex.push((num >> (8 * i)) & 0xFF);
    }
    return hex.map(b => b.toString(16).padStart(2, "0")).join("");
  },
  

  handleInputChange(e) {
    this.setData({ sendText: e.detail.value });
  },

  startBluetoothScan() {
    const that = this;
    that.addLog("🛠️ 初始化蓝牙适配器...");
    wx.openBluetoothAdapter({
      success() {
        that.addLog("✅ 蓝牙适配器初始化成功");
        wx.startBluetoothDevicesDiscovery({
          allowDuplicatesKey: false,
          success() {
            that.addLog("🔍 开始搜索蓝牙设备...");
            wx.onBluetoothDeviceFound((res) => {
              res.devices.forEach(device => {
                if (device.name || device.localName) {
                  const exist = that.data.devices.find(d => d.deviceId === device.deviceId);
                  if (!exist) {
                    that.setData({ devices: [...that.data.devices, device] });
                    that.addLog(`✅ 发现设备: ${device.name} (${device.deviceId})`);
                  }
                }
              });
            });
          },
          fail(err) {
            that.addLog("❌ 搜索失败: " + err.errMsg);
          }
        });
      },
      fail(err) {
        that.addLog("❌ 蓝牙初始化失败: " + err.errMsg);
      }
    });
  },

  connectDevice(e) {
    const that = this;
    const deviceId = e.currentTarget.dataset.deviceId;
    that.addLog(`🔗 连接设备 ${deviceId}...`);
    wx.createBLEConnection({
      deviceId,
      success() {
        that.addLog(`✅ 设备 ${deviceId} 连接成功`);
        that.setData({ connected: true, connectedDeviceId: deviceId });
        wx.stopBluetoothDevicesDiscovery();

        wx.getBLEDeviceServices({
          deviceId,
          success(res) {
            const primaryService = res.services.find(s => s.uuid.toUpperCase() === SERVICE_UUID.toUpperCase());
            if (!primaryService) {
              that.addLog("❌ 未找到指定服务 UUID");
              return;
            }
            wx.getBLEDeviceCharacteristics({
              deviceId,
              serviceId: SERVICE_UUID,
              success(res) {
                res.characteristics.forEach(char => {
                  if (char.uuid.toUpperCase() === NOTIFY_CHARACTERISTIC_UUID.toUpperCase()) {
                    wx.notifyBLECharacteristicValueChange({
                      deviceId,
                      serviceId: SERVICE_UUID,
                      characteristicId: char.uuid,
                      state: true,
                      success() {
                        that.addLog(`🔔 启用了 Notify (UUID: ${char.uuid})`);
                        wx.onBLECharacteristicValueChange((res) => {
                          const newData = new Uint8Array(res.value);
                          const merged = new Uint8Array(that.data.bleBuffer.length + newData.length);
                          merged.set(that.data.bleBuffer);
                          merged.set(newData, that.data.bleBuffer.length);

                          let offset = 0;
                          while (offset < merged.length - 7) {
                            if (merged[offset] === 0xFA && merged[offset + 1] === 0xFA) {
                              const len = merged[offset + 5] << 8 | merged[offset + 4];
                              const totalLength = 6 + len + 2;
                              if (offset + totalLength <= merged.length) {
                                const frame = merged.slice(offset, offset + totalLength);
                                const decoded = that.decodeMessage(frame.buffer);
                                const hexStr = that.arrayBufferToHex(frame.buffer);
                                that.addLog(`📩 完整数据包: 0x${hexStr}`);
                                that.addLog(`📖 解码结果: ${typeof decoded === 'string' ? decoded : JSON.stringify(decoded, null, 2)}`);
                                that.setData({ decodedResult: decoded });
                                offset += totalLength;
                              } else {
                                break;
                              }
                            } else {
                              offset++;
                            }
                          }
                          const remaining = merged.slice(offset);
                          that.setData({ bleBuffer: Array.from(remaining) });
                        });
                      },
                      fail(err) {
                        that.addLog("❌ 启用 Notify 失败: " + err.errMsg);
                      }
                    });
                  }
                });
              },
              fail(err) {
                that.addLog("❌ 获取特征值失败: " + err.errMsg);
              }
            });
          },
          fail(err) {
            that.addLog("❌ 获取服务失败: " + err.errMsg);
          }
        });

        wx.onBLEConnectionStateChanged((res) => {
          if (!res.connected) {
            that.addLog(`⚠️ 设备已断开`);
            that.setData({ connected: false, connectedDeviceId: "" });
          }
        });
      },
      fail(err) {
        that.addLog("❌ 连接失败: " + err.errMsg);
      }
    });
  },

  // 其余部分保持不变（sendData, buildCommand, decodeMessage, 等）

  uploadLogsToCloud() {
    const logs = this.data.logs;
    if (!logs || logs.length === 0) {
      wx.showToast({ title: "暂无日志", icon: "none" });
      return;
    }
  
    wx.cloud.database().collection('bleLogs').add({
      data: {
        timestamp: new Date(),
        logs: logs
      },
      success: res => {
        this.addLog("☁️ 日志上传成功: " + res._id);
        wx.showToast({ title: "日志已上传", icon: "success" });
      },
      fail: err => {
        this.addLog("❌ 日志上传失败: " + err.errMsg);
        wx.showToast({ title: "上传失败", icon: "none" });
      }
    });
  },
  
  sendData() {
    const that = this;
    if (!that.data.connected) {
      wx.showToast({ title: '未连接设备', icon: 'none' });
      return;
    }
    if (!that.data.sendText) {
      wx.showToast({ title: '请输入数据', icon: 'none' });
      return;
    }

    const input = that.data.sendText.trim();
    if (input.length < 4) {
      wx.showToast({ title: '指令格式错误', icon: 'none' });
      return;
    }

    let commandCode = parseInt(input.slice(0, 4), 16);
    let dataString = input.slice(4);
    let packet = that.buildCommand(commandCode, dataString);

    if (!packet) {
      wx.showToast({ title: '数据包构造失败', icon: 'none' });
      return;
    }

    wx.writeBLECharacteristicValue({
      deviceId: that.data.connectedDeviceId,
      serviceId: SERVICE_UUID,
      characteristicId: WRITE_CHARACTERISTIC_UUID,
      value: packet.buffer,
      success() {
        that.addLog(`✅ 发送成功 (HEX): ${that.arrayBufferToHex(packet)}`);
      },
      fail(err) {
        that.addLog("❌ 发送失败: " + err.errMsg);
      }
    });
  },

  buildCommand(commandCode, data = "") {
    const FRAME_HEADER = new Uint8Array([0xFA, 0xFA]);
    let commandBytes = new Uint8Array([(commandCode >> 8) & 0xFF, commandCode & 0xFF]);

    let dataBytes = new Uint8Array([]);
    if (data && data.length > 0) {
      let hexArray = data.match(/.{1,2}/g) || [];
      dataBytes = new Uint8Array(hexArray.map(byte => parseInt(byte, 16)));
    }

    let lengthBytes = new Uint8Array([dataBytes.length & 0xFF, (dataBytes.length >> 8) & 0xFF]);
    let frameWithoutCRC = this.concatUint8Arrays(FRAME_HEADER, commandBytes, lengthBytes, dataBytes);
    let crcValue = crc16.generateCRC16CheckCode(frameWithoutCRC);
    let crcBytes = new Uint8Array([crcValue & 0xFF, (crcValue >> 8) & 0xFF]);

    return this.concatUint8Arrays(frameWithoutCRC, crcBytes);
  },

  concatUint8Arrays(...arrays) {
    let totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
    let result = new Uint8Array(totalLength);
    let offset = 0;
    for (let arr of arrays) {
      result.set(arr, offset);
      offset += arr.length;
    }
    return result;
  },

  arrayBufferToHex(buffer) {
    return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, "0").toUpperCase()).join(" ");
  },
  decodeMessage(buffer) {
    const data = new Uint8Array(buffer);
    if (data[0] !== 0xFA || data[1] !== 0xFA) return "❌ 无效帧头";
  
    const cmd = (data[3] << 8) | data[2];
    const len = (data[5] << 8) | data[4];
    const payload = data.slice(6, 6 + len);
    const crcFromDevice = (data[data.length - 1] << 8) | data[data.length - 2];
    const calculatedCRC = crc16.generateCRC16CheckCode(data.slice(0, 6 + len));
    if (crcFromDevice !== calculatedCRC) return "❌ CRC 校验失败";
  
    switch (cmd) {
      case 0x00E0: return this.decodeE0(payload);
      case 0x00E1: return this.decodeE1(payload);
      case 0x00E2: return this.decodeE2(payload);
      case 0x00E5: return this.decodeE5(payload);
      case 0x01F0: return this.decodeF0(payload); // F0 01
      default: return this.decodeSuccessOrFail(payload);
    }
  },

  
  decodeE0(payload) {
    try {
      // 1️⃣ 剔除非法 UTF-8 尾部符号（± => C2 B1）
      if (
        payload.length >= 2 &&
        payload.at(-2) === 0xC2 &&
        payload.at(-1) === 0xB1
      ) {
        payload = payload.slice(0, -2);
      }
  
      // 2️⃣ 解码 UTF-8（仅包含英文/数字，兼容微信）
      const text = String.fromCharCode(...payload); // 使用 String.fromCharCode 避免 TextDecoder 平台兼容问题
  
      // 3️⃣ 按协议解析每行键值对
      const lines = text.split("\n").filter(Boolean);
      const result = {};
      lines.forEach((line) => {
        const [key, value] = line.split(":");
        if (key) result[key.trim()] = (value || "").trim(); // 缺值视为空
      });
  
      return result;
    } catch (e) {
      return "❌ 设备信息解码失败";
    }
  },

  decodeE1(payload) {
    const readUInt16 = (i) => payload[i] | (payload[i + 1] << 8);
    const readUInt32 = (i) =>
      payload[i] |
      (payload[i + 1] << 8) |
      (payload[i + 2] << 16) |
      (payload[i + 3] << 24);
  
    const statusMap = {
      0: "设备空闲",
      1: "计划暂停",
      2: "计划运行",
      3: "遥控暂停",
      4: "遥控运行",
      5: "本体暂停",
      6: "本体运行"
    };
  
    const result = {};
  
    try {
      if (payload.length >= 1)
        result.电池电量 = payload[0] === 0xFF ? "正在充电" : `${payload[0]}%`;
      if (payload.length >= 2)
        result.当前状态 = statusMap[payload[1]] || `未知状态(${payload[1]})`;
      if (payload.length >= 4)
        result.计划完成天数 = readUInt16(2);
      if (payload.length >= 6)
        result.当前运行时间 = readUInt16(4);
      if (payload.length >= 8)
        result.当日运行次数 = readUInt16(6);
      if (payload.length >= 12)
        result.用户UID = readUInt32(8);
      if (payload.length >= 16)
        result.计划PID = readUInt32(12);
      if (payload.length >= 20)
        result.计划类型 = readUInt32(16);
      if (payload.length >= 24)
        result.序列SID = readUInt32(20);
      if (payload.length >= 28)
        result.手指FID = readUInt32(24);
      if (payload.length >= 29)
        result.遥控模式 = payload[28];
      if (payload.length >= 30)
        result.遥控力度 = payload[29];
      if (payload.length >= 32)
        result.遥控总时长 = readUInt16(30);
      if (payload.length >= 34)
        result.当前运行时长 = readUInt16(32);
  
      return result;
    } catch (e) {
      return "❌ 解析出错: " + e.message;
    }
  },

  decodeE2(payload) {
    if (payload.length < 12) return "❌ 数据长度不足";
  
    const readUInt32 = (i) =>
      payload[i] |
      (payload[i + 1] << 8) |
      (payload[i + 2] << 16) |
      (payload[i + 3] << 24);
  
    return {
      训练日期天: readUInt32(0),
      计划PID: readUInt32(4),
      计划类型: readUInt32(8)
    };
  }, 
  
  decodeE5(payload) {
    if (payload.length !== 1) return "❌ 数据格式异常";
  
    return payload[0] === 0x01
      ? "✅ 遥控命令执行成功"
      : payload[0] === 0x00
      ? "❌ 遥控命令执行失败"
      : `⚠️ 未知返回码: ${payload[0]}`;
  },

  decodeF0(payload) {
    if (payload.length < 12) return "❌ 数据长度不足";
  
    const readUInt32 = (i) =>
      payload[i] |
      (payload[i + 1] << 8) |
      (payload[i + 2] << 16) |
      (payload[i + 3] << 24);
  
    const uid = readUInt32(0);
    const pid = readUInt32(4);
    const type = readUInt32(8);
    const planData = payload.slice(12);
  
    const text = String.fromCharCode(...planData); // 计划数据一般是 UTF-8 可读的文本
  
    return {
      用户UID: uid,
      计划PID: pid,
      计划类型: type,
      计划内容: text.trim() || "<空>"
    };
  },
  


  

  decodeSuccessOrFail(payload) {
    if (payload.length !== 1) return "❌ 返回值异常";
    return payload[0] === 0x01 ? "✅ 操作成功" : payload[0] === 0x00 ? "❌ 操作失败" : `⚠️ 未知返回码: ${payload[0]}`;
  },

  onUnload() {
    if (this.data.connectedDeviceId) {
      wx.closeBLEConnection({ deviceId: this.data.connectedDeviceId });
    }
    wx.closeBluetoothAdapter();
  },
  
  goToAbout() {
    wx.navigateTo({ url: '/pages/about/about' });
  },
  
  goToGuide() {
    wx.navigateTo({ url: '/pages/guide/guide' });
  },
  
});


