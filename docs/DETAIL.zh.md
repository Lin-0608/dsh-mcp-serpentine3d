# Serpentine3D 桥接

把 Serpentine3D 自带的 MCP 服务器接到 DeepSeek Harness，让 agent 直接驱动建模。

## 前提

- 本机已安装 Serpentine3D 0.13.3 或更新版本，并保持应用窗口打开。MCP 服务器通过本机回环 JSON-RPC（`~/.serpentine3d/rpc.port`）转发到运行中的图形界面；应用关闭时工具调用返回连接错误。
- 插件以子进程方式启动 `serp3d.exe --mcp`，可执行文件按以下顺序解析：
  1. 环境变量 `SERP3D_EXE`（可指向 exe 或 AppImage 路径）；
  2. Windows 下的 `%LOCALAPPDATA%\Programs\Serpentine3D\serp3d.exe`；
  3. `PATH` 上的 `serp3d`。

## 提供的工具

连接后 agent 看到 15 个 `mcp__serpentine3d__serp_*` 工具：场景信息、截图、建曲线、建曲面、布尔、变换、选择、命令行、脚本草稿、图层、导入、导出、测量、撤销、视图。截图以 PNG 图片返回，agent 能看见视口。

## 附带技能

`serpentine3d-modeling` 由 `index.js` 通过 `ctx.skills.register()` 注册，随插件走，不落在 `~/.dsh/skills`。内容是固定工作流：先读场景，再按精确坐标分阶段命名建模，每阶段截图核验，失败先撤销，最后报告命名、尺寸与未验证项。

## 限制

- 只绑定 `--mcp` 的 stdio 模式，不启动界面；界面由用户自己开。
- 几何修改进 Serpentine3D 的撤销历史；导出文件等文档外副作用不受撤销保护。
- 单次工具调用最长 120 秒。
- 界面关闭或崩溃时，工具仍在列表里，但每次调用都失败；这是预期行为。

## 许可证

MIT。