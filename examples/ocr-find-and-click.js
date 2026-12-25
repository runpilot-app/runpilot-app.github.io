/**
 * 示例：OCR 找字点击
 * 用 OCR 识别屏幕上的指定文字并点击。
 * 适合控件文字拿不到、但界面上有明确文字的场景
 * （如某些网页、图片按钮、自绘界面）。
 *
 * 使用前修改：
 * - TARGET_TEXT：要查找并点击的文字，如「登录」「确定」
 *
 * 前置条件：已开启无障碍服务，并授权屏幕截图。
 * 官网：https://runpilot.cn
 */

var TARGET_TEXT = '登录';

function main() {
    log('开始查找文字：' + TARGET_TEXT);

    if (!captureScreen()) {
        toast('请先授权屏幕截图');
        log('错误：截图授权失败');
        return;
    }

    // ocrFind 返回所有匹配项，每项含文字内容与中心坐标 (x, y)
    var results = ocrFind(TARGET_TEXT);

    if (results.length > 0) {
        var target = results[0];
        log('找到文字: ' + target.text + ' 坐标: (' + target.x + ', ' + target.y + ')');
        safeClick(target.x, target.y);
        toast('已点击：' + target.text);
    } else {
        log('未找到文字：' + TARGET_TEXT);
        toast('未找到目标文字');

        // 调试：打印当前屏幕识别到的前 5 个结果，
        // 看看目标文字是不是被识别成了别的样子
        var allResults = ocrResults();
        if (allResults.length > 0) {
            log('当前屏幕识别到的部分文字：');
            for (var i = 0; i < Math.min(allResults.length, 5); i++) {
                log('[' + i + '] ' + allResults[i].text);
            }
        }
    }
}

main();
