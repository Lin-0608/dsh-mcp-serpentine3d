# dsh-mcp-serpentine3d

DeepSeek Harness 插件：接通 [Serpentine3D](https://github.com/chisomobanzi/Serpentine3D)
自带的 MCP 服务器，让 agent 按用户提示词建模。

## 组成

| 文件 | 作用 |
| --- | --- |
| `cordis.patch.yml` | 插入 `@deepseek-ai/dsh-mcp-client`（stdio，`serp3d --mcp`）和本包的技能行 |
| `index.js` | 通过 `ctx.skills.register()` 注册内嵌技能 `serpentine3d-modeling` |
| `skills/serpentine3d-modeling/SKILL.md` | 建模工作流：读场景 → 建几何 → 截图核验 |
| `docs/DETAIL.md`、`docs/DETAIL.zh.md`、`locale/*.json`、`icon.svg` | 插件页显示资源 |

## 前提

- Serpentine3D 0.13.3 或更新版本，且应用窗口打开。
- 插件以子进程启动 `serp3d --mcp`；可执行文件按 `SERP3D_EXE` →
  Windows 的 `%LOCALAPPDATA%\Programs\Serpentine3D\serp3d.exe` → `PATH` 上的
  `serp3d` 顺序解析。Linux AppImage、macOS 应用或非默认安装路径请设置
  `SERP3D_EXE`。

```powershell
# Windows，非默认安装路径
[Environment]::SetEnvironmentVariable('SERP3D_EXE', 'D:\Apps\Serpentine3D\serp3d.exe', 'User')
```

## 安装

**Plugins → Add plugin** 选择本目录，或在会话中调用 `plugin_manager` 的
`install_bundle`，target 用本目录绝对路径。安装后重开一个会话。

包尚未发布到 npm；当前从本地目录或 Git 地址安装。公开仓库未建立前，
`package.json` 里不写 `repository`。

## 使用

先打开 Serpentine3D 窗口，再向 agent 提要求，例如：

> 用 Serpentine3D 建一个 40×30×20 的盒子，截图给我看。

agent 会调用 `mcp__serpentine3d__serp_*` 工具，返回截图与场景信息。界面关闭时，
工具仍在列表里但每次调用都报连接错误；这是预期行为。

## 限制

- 只绑定 `--mcp` 的 stdio 模式，不启动界面。
- 几何修改进 Serpentine3D 的撤销历史；导出文件不受撤销保护。
- 单次工具调用最长 120 秒。

## 许可证

MIT，见 [LICENSE](LICENSE)。