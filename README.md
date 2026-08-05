# Bluetooth Bionic Hand — WeChat Miniprogram Controller

> 蓝牙仿生手 · Outstanding Undergraduate Graduation Design Award

A WeChat miniprogram that drives a Bluetooth Low Energy (BLE) bionic prosthetic hand:
device discovery and pairing, gesture commands, per-finger force and timing configuration,
and live decoding of device telemetry.

This was my undergraduate graduation design, which received the **Outstanding Undergraduate
Graduation Design Award**. The full engineering write-up is included as
[`任文涛_蓝牙仿生手开发手册.pdf`](任文涛_蓝牙仿生手开发手册.pdf) (development manual, in Chinese).

---

## Features

| Tab | Purpose |
| --- | --- |
| 遥控器 (Remote) | Scan for and connect to the hand over BLE; send gesture commands; view a live packet log |
| 力度调节 (Force) | Pick a function (抓握 / 分指 / 对指 / 镜像 / 组合 / 按摩) and a finger, then set strength and duration |
| 健康生活 (Health) | Rehabilitation and daily-use content |
| 更多 (More) | Device introduction, usage guide, plan configuration |

Supported gesture actions on the remote page: start device, hold (抓握), split fingers (分指),
release (自由), stop, and firmware-upgrade restart. Device info and status can be polled on demand,
and session logs can be uploaded to WeChat Cloud for later inspection.

## BLE protocol

The hand exposes one service with a write characteristic and a notify characteristic:

| Role | UUID |
| --- | --- |
| Service | `836662E0-B174-11EC-B909-0242AC120002` |
| Write | `836662E1-B174-11EC-B909-0242AC120002` |
| Notify | `836662E2-B174-11EC-B909-0242AC120002` |

Frames are built in `pages/index/index.js`: a command code plus a hex payload, checksummed with a
table-driven **CRC16 (Modbus)** implementation, then written as an `ArrayBuffer`. Incoming notify
packets are buffered and dispatched by command code — `0xE0`, `0xE1`, `0xE2`, `0xE5` and `0xF0 01`
each have their own decoder that turns the raw payload into readable device state.

Example command codes:

| Code | Action |
| --- | --- |
| `E5 02` | Start device / run gesture (9-byte parameter block) |
| `D3 00` | Hold — grasp |
| `D4 00` | Free — release |
| `E4 00` | Stop |
| `E6 00` | Restart for firmware upgrade |
| `E0 00` / `E1 00` | Read device info / status |

## Project structure

```
miniprogram/
├── app.js / app.json / app.wxss    # entry, routing, tabBar, cloud init
├── pages/
│   ├── index/                      # BLE scan, connect, gesture remote, packet log, CRC16
│   ├── shop/                       # force & duration configuration
│   ├── planConfig/                 # training plan setup
│   ├── faxian/ faxianDetail/       # health content
│   ├── about/ guide/               # device introduction, usage instructions
│   └── ...
├── images/
└── utils/util.js
任文涛_蓝牙仿生手开发手册.pdf          # development manual (Chinese)
```

## Running it

1. Install [WeChat DevTools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html).
2. Import the `miniprogram/` directory as a miniprogram project. Account-specific identifiers have
   been replaced with placeholders — set `appid` in `project.config.json` to your own AppID
   (or use a test account).
3. If you use the log-upload feature, replace `YOUR_CLOUD_ENV_ID` in `app.js`
   (`wx.cloud.init({ env: ... })`) with your cloud environment ID and create a `bleLogs` collection.
4. **BLE does not work in the simulator.** Preview on a real phone, grant Bluetooth and location
   permissions, and have the hand powered on and advertising.

Without the physical device you can still browse the UI, but scanning will find nothing.

## 中文简介

本科优秀毕业设计。基于微信小程序实现蓝牙仿生手的上位机控制：BLE 设备扫描与连接、手势指令下发
（抓握 / 分指 / 对指 / 镜像 / 组合 / 按摩）、分手指的力度与时间调节、设备状态与信息的实时解析，
以及运行日志的云端上传。通信采用自定义帧格式 + CRC16(Modbus) 校验，收发逻辑集中在
`pages/index/index.js`。完整设计说明见仓库内的开发手册 PDF。

## License

[MIT](LICENSE) © Wentao Ren
