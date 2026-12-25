/**
 * 示例：滑动浏览
 * 重复上滑翻页，适合列表、文章等需要逐页浏览的界面。
 *
 * 使用前修改：
 * - SWIPE_COUNT：滑动次数
 * - INTERVAL_MS：每次滑动后停留毫秒数（留给页面加载和阅读）
 * - 坐标按 1080 宽屏幕写的，窄屏手机把 x 改小一些
 *
 * 前置条件：已开启无障碍服务，运行前打开要浏览的页面。
 * 官网：https://runpilot.cn
 */

var SWIPE_COUNT = 5;
var INTERVAL_MS = 1000;

function main() {
    toast('开始滑动浏览');
    for (var i = 0; i < SWIPE_COUNT; i++) {
        // swipe(起点x, 起点y, 终点x, 终点y, 滑动时长ms)
        swipe(540, 1500, 540, 500, 300);
        log('滑动第 ' + (i + 1) + ' 次');
        sleep(INTERVAL_MS);
    }
    toast('滑动完成');
}

main();
