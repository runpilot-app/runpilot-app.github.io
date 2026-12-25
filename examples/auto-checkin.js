/**
 * 示例：自动签到
 * 按控件文字查找按钮并点击，适合每天手动签到的场景。
 *
 * 使用前修改：
 * - TARGET_TEXT：按钮上显示的文字，如「签到」「立即签到」
 * - WAIT_MS：等待按钮出现的最长毫秒数
 *
 * 前置条件：已在系统设置中为 RunPilot 开启无障碍服务，
 * 且运行脚本时目标 App 已打开到签到页面。
 * 官网：https://runpilot.cn
 */

var TARGET_TEXT = '签到';
var WAIT_MS = 3000;

function main() {
    toast('开始查找「' + TARGET_TEXT + '」按钮');
    sleep(1000);

    var btn = text(TARGET_TEXT).findOne(WAIT_MS);
    if (btn) {
        click(btn.x, btn.y);
        // 只表示点击已发出，是否签到成功以目标 App 页面提示为准
        toast('已点击「' + TARGET_TEXT + '」按钮');
        log('点击坐标: (' + btn.x + ', ' + btn.y + ')');
    } else {
        toast('未找到「' + TARGET_TEXT + '」按钮');
        log('未找到目标文字，请确认已打开签到页面，或修改 TARGET_TEXT');
    }
}

main();
