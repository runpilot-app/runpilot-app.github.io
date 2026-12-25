/**
 * 示例：连续点击
 * 在固定坐标重复点击，演示最基础的坐标点击与循环。
 *
 * 使用前修改：
 * - CLICK_X / CLICK_Y：点击坐标（像素），与手机分辨率有关，
 *   可先用 App 内的坐标拾取或脚本生成器标记位置
 * - CLICK_COUNT：点击次数
 * - INTERVAL_MS：每次点击间隔毫秒数
 *
 * 前置条件：已开启无障碍服务。
 * 官网：https://runpilot.cn
 */

var CLICK_X = 500;
var CLICK_Y = 1000;
var CLICK_COUNT = 10;
var INTERVAL_MS = 500;

function main() {
    toast('开始连续点击');
    for (var i = 0; i < CLICK_COUNT; i++) {
        click(CLICK_X, CLICK_Y);
        log('点击第 ' + (i + 1) + ' 次');
        sleep(INTERVAL_MS);
    }
    toast('连续点击完成');
}

main();
