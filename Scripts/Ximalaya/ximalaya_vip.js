/*
 * 喜马拉雅 VIP / 付费内容解锁脚本（模版）
 *
 * Created by yuxilong on 2026/06/04
 *
 * 工作方式：
 *   作为 http-response 脚本运行，拿到喜马拉雅 API 的返回体后，
 *   将会员状态 / 付费判定相关字段改写为「已开通 / 免费」，再通过 $done 回写。
 *
 * 当前为模版：仅搭好解析、改写、回写、异常兜底的骨架，
 *   具体改写哪些字段需根据真实接口抓包后补充（见下方 TODO）。
 */

const consoleLog = false; // 调试日志开关：定位字段时置 true

let body = $response.body;

try {
  // 非 JSON 响应直接放行，避免误伤
  if (!body) {
    $done({});
  } else {
    let obj = JSON.parse(body);

    // TODO: 根据真实接口结构改写会员 / 付费字段，例如：
    //   obj.data.isVip = true;
    //   obj.data.vipStatus = 1;
    //   obj.data.isPaid = false;        // 标记为免费
    //   obj.data.albumIsPaid = false;
    //   obj.data.trackQualityLevel = ...; // 解锁音质
    // 不同接口字段不同，需逐个接口适配。

    if (consoleLog) {
      console.log("喜马拉雅响应原始结构: " + JSON.stringify(obj));
    }

    body = JSON.stringify(obj);
    $done({ body });
  }
} catch (e) {
  // 解析或改写失败时原样放行，保证 App 正常使用
  if (consoleLog) {
    console.log("喜马拉雅VIP解锁脚本异常: " + e);
  }
  $done({});
}
