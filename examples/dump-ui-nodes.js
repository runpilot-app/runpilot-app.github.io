/**
 * 示例：界面节点分析
 * 把当前界面的控件层级以树状图打印到运行日志：
 * [层级] ├── 类名 #ID "文字" <描述> [属性]
 *
 * 用途：写脚本前先看清界面结构，确认按钮的文字、ID
 * 和可点击属性，再决定用 text() 查找还是坐标点击。
 *
 * 前置条件：已开启无障碍服务，运行前打开要分析的页面，
 * 运行后到 RunPilot 的运行日志里查看输出。
 * 官网：https://runpilot.cn
 */

function main() {
    log('正在生成界面层级树...');

    var nodes = dumpNodes();
    if (!nodes || nodes.length === 0) {
        log('未能获取到界面节点，请确保无障碍服务已开启。');
        return;
    }

    for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var depth = n.depth || 0;

        var indent = '';
        for (var j = 0; j < depth; j++) {
            indent += '│  ';
        }
        indent += '├─ ';

        var className = n.className ? n.className.split('.').pop() : 'View';

        // 把文字里的换行转义，避免日志被撑乱
        var formatString = function (str) {
            if (!str) return '';
            return str.replace(/\r\n/g, '\\n').replace(/[\r\n]/g, '\\n');
        };

        var safeText = formatString(n.text);
        var safeDesc = formatString(n.desc);

        var idInfo = n.id ? (' #' + n.id.replace(/.*:id\//, '')) : '';
        var textInfo = safeText ? (' "' + safeText + '"') : '';
        var descInfo = (!safeText && safeDesc) ? (' <' + safeDesc + '>') : '';

        var attr = '';
        if (n.clickable) attr += '[可点击]';
        if (n.editable) attr += '[输入框]';

        // 过滤没有信息量的节点
        if (n.text || n.id || n.desc || n.clickable || n.editable) {
            log(indent + className + idInfo + textInfo + descInfo + ' ' + attr);
        }
    }

    log('--------------------------------------');
    log('总节点数: ' + nodes.length);
    toast('界面分析完成，请查看日志');
}

main();
