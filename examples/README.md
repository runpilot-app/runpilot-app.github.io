# RunPilot 示例脚本

这里是 [RunPilot](https://runpilot.cn)（免 Root 安卓自动化脚本工具）的官方示例脚本，全部用 JavaScript 编写，在 RunPilot App 内运行。下载 App：[官网](https://runpilot.cn/) · [GitHub Releases](https://github.com/runpilot-app/runpilot-app.github.io/releases)

## 示例列表

| 文件 | 做什么 | 演示的 API |
|---|---|---|
| [auto-checkin.js](auto-checkin.js) | 按控件文字找「签到」按钮并点击 | `text().findOne()`、`click()` |
| [repeat-click.js](repeat-click.js) | 固定坐标连续点击 | `click()`、循环、`sleep()` |
| [swipe-browse.js](swipe-browse.js) | 重复上滑翻页浏览 | `swipe()` |
| [find-image.js](find-image.js) | 截图找模板图片并点击 | `captureScreen()`、`findImage()` |
| [find-color.js](find-color.js) | 截图找指定颜色并点击 | `captureScreen()`、`findColor()` |
| [ocr-find-and-click.js](ocr-find-and-click.js) | OCR 识别指定文字并点击，找不到时打印识别结果方便调试 | `ocrFind()`、`ocrResults()`、`safeClick()` |
| [dump-ui-nodes.js](dump-ui-nodes.js) | 把当前界面控件层级打印成树状图到日志 | `dumpNodes()` |

## 怎么用

1. 在 RunPilot 里新建脚本，把示例代码粘贴进编辑器（或导入 .js 文件）。
2. 看脚本开头的注释，改掉标出的参数——每个示例要改的变量都集中在文件顶部，如目标文字、点击坐标、次数。
3. 按注释准备前置条件：所有示例都需要先在系统设置中为 RunPilot 开启**无障碍服务**；找图、找色、OCR 示例还需要授权**屏幕截图**。无障碍开启方法见官网教程：[安卓无障碍服务怎么开启](https://runpilot.cn/articles/wuzhangai/)。
4. 打开目标 App 的对应页面，回到 RunPilot 运行脚本，在运行日志里看执行过程。

坐标类示例（连续点击、滑动浏览）的坐标与手机分辨率有关，换手机时先用 App 内的坐标拾取或脚本生成器重新标记位置。定位方式怎么选（控件 / 找图 / OCR）可参考：[自动点击器哪个好用](https://runpilot.cn/articles/dianjiqi-tuijian/)。

## 说明

- 示例脚本可自由使用、修改和分享；RunPilot App 本体为闭源软件。
- 请在遵守法律法规与目标平台规则的前提下使用自动化脚本，因违规使用产生的后果由使用者自行承担。
- 示例跑不通或想看某个场景的写法，欢迎到 [Issues](https://github.com/runpilot-app/runpilot-app.github.io/issues) 反馈，附上机型、安卓版本和 RunPilot 版本。
