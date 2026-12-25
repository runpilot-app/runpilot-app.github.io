/**
 * 示例：找色点击
 * 在当前屏幕截图中查找指定颜色，找到后点击该位置。
 * 适合颜色特征明显、位置不固定的按钮或标记。
 *
 * 使用前修改：
 * - TARGET_COLOR：目标颜色的十六进制值，如橙色按钮的 '#F97316'
 * - TOLERANCE：颜色容差，数值越大匹配越宽松，
 *   找不到时调大，误点时调小
 *
 * 前置条件：已开启无障碍服务，并授权屏幕截图。
 * 官网：https://runpilot.cn
 */

var TARGET_COLOR = '#F97316';
var TOLERANCE = 16;

function main() {
    toast('开始找色');
    sleep(1000);

    if (!captureScreen()) {
        toast('截图失败，请先授权屏幕截图');
        return;
    }

    var color = findColor(TARGET_COLOR, TOLERANCE);
    if (color) {
        log('找到颜色: (' + color.x + ', ' + color.y + ')');
        click(color.x, color.y);
    } else {
        toast('未找到目标颜色');
        log('可尝试调大 TOLERANCE，或确认目标颜色值是否准确');
    }
}

main();
