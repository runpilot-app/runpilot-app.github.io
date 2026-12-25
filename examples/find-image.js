/**
 * 示例：找图点击
 * 在当前屏幕截图中查找模板图片，找到后点击其中心位置。
 * 适合没有文字、控件也拿不到的图标类按钮。
 *
 * 使用前准备：
 * - 把目标图标的截图保存为模板图片，放进 RunPilot 的图片目录
 *   （脚本日志会打印图片目录和已有图片列表）
 * - TEMPLATE_NAME 改成你的模板文件名
 * - THRESHOLD 是匹配相似度（0~1），找不到时适当调低，
 *   误点时适当调高
 *
 * 前置条件：已开启无障碍服务，并授权屏幕截图。
 * 官网：https://runpilot.cn
 */

var TEMPLATE_NAME = 'TargetPicture.png';
var THRESHOLD = 0.8;

function main() {
    toast('开始找图');
    sleep(1000);

    if (!captureScreen()) {
        toast('截图失败，请先授权屏幕截图');
        return;
    }

    var img = findImage(TEMPLATE_NAME, THRESHOLD);
    if (img) {
        log('找到图片: (' + img.x + ', ' + img.y + ')');
        click(img.x, img.y);
    } else {
        toast('未找到目标图片');
        log('图片目录: ' + imagesDir());
        log('可用图片: ' + JSON.stringify(listImages()));
    }
}

main();
