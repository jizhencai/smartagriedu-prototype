# SmartAgriEdu 免费原型：发布与更新指南

这是本地准备的、可直接上传到 GitHub Pages 的静态原型。尚未发布到 GitHub，也没有创建任何线上仓库。

## 包含什么

| 文件 | 用途 |
|---|---|
| index.html | 全部界面、布局和交互 |
| site-content.js | 模块标题、章节正文、作者和资料链接；日常内容主要修改这里 |
| resources/demo-reflectance.csv | 可下载的虚构示例数据；12 行 |
| resources/sample-reading.html | 可在线阅读、用浏览器打印为 PDF 的示例讲义 |
| README_zh.md | 本指南 |

网站使用普通 HTML/CSS/JavaScript，不依赖 npm、React、数据库或付费模板。可以先双击 index.html 本地查看。上传后使用 HTTPS 网站网址访问。

## 原型范围

- 首页展示六个模块位置。
- 一个以 High-throughput phenotyping 为主题的示例模块，包含两个示例 Learning Units。
- 章节折叠/展开、独立阅读视图、模块搜索、移动端布局。
- 阅读示例讲义、下载示例 CSV。
- PPT 和 PDF 占位资源显示 Link pending，没有伪造可用的下载按钮。
- 五个待填模块可以打开，明确显示内容待补充。
- 页面明确标注为原型；这些标题不代表已经通过审核的 AI4AgroIoT 正式课程。
- 没有教师上传后台、账号、测验或学习记录。

## 1. 解压并本地查看

解压 smartagriedu-prototype.zip。打开包含 index.html 的文件夹，然后双击 index.html。

浏览首页、进入演示模块、展开两个章节、打开学习单元，并测试示例下载。

## 2. 创建 GitHub 仓库

1. 登录 https://github.com ，首次使用则创建免费账号并验证邮箱。
2. 右上角 + → New repository。
3. Repository name 填 smartagriedu-prototype。
4. Visibility 选 Public。免费 GitHub Pages 在此流程中使用公开仓库。
5. Add README 设为开启，创建 main 分支。
6. 点击 Create repository。

这个方案的网站和仓库都是公开的。只上传可公开的原型代码与演示资料。

## 3. 上传文件

1. 进入仓库的 Code 页面。
2. Add file → Upload files。
3. 将解压后文件夹“里面的内容”拖入上传区，包括 index.html、site-content.js、resources 文件夹和本指南。
4. 不要上传 ZIP 本身，也不要把整个文件夹再嵌套成一层。
5. 填写提交说明，例如 Add SmartAgriEdu prototype。
6. 提交到 main。你拥有的新建个人仓库通常可以直接 Commit changes；如果选择创建新分支，则需完成 Pull request 并合并到 main。

上传后，仓库主页面应该直接看见 index.html 和 site-content.js；resources 是同一级文件夹。

## 4. 开启 GitHub Pages

1. Settings → Pages。
2. Build and deployment → Source → Deploy from a branch。
3. Branch 选 main。
4. Folder 选 /(root)。
5. Save。
6. 等待部署完成，返回这个页面点击 Visit site。

网址格式是 https://YOUR-USERNAME.github.io/smartagriedu-prototype/ 。实际链接以 GitHub 显示的结果为准。更新可能需要最多约十分钟；可以在 Actions 查看构建/部署是否成功。

不需要购买域名、配置 _config.yml、选择 Jekyll 主题或编写 GitHub Actions 工作流。

## 5. 添加你自己的 Drive 资料

1. 在 Drive 中创建 SmartAgriEdu_Demo_Materials 文件夹。
2. 上传你准备公开演示的 PDF/PPTX/CSV。
3. 对演示文件：Share → General access → Anyone with the link → Viewer → Done。
4. Share → Copy link。
5. 如果学生需要下载，在 Share 的设置中确认没有禁止 Viewer 下载。
6. 学校账号如不允许外部共享，需解决该账号的组织访问设置；不能仅靠网页代码绕过。

不用把 Drive 整个根目录或工作稿文件夹公开。无需向网站填写 Google 密码或 API 密钥。

## 6. 把 Drive 链接放进网页

在 GitHub 中打开 site-content.js，点击铅笔按钮 Edit this file。

找到示例：

```js
{title: "Lecture slides", type: "PPTX", description: "Replace the empty URL in site-content.js with your shared Drive link.", url: "", download: false}
```

仅修改其内容，例如：

```js
{
  title: "Introduction to phenotyping — slides",
  type: "PPTX",
  description: "Teaching slides by Jizhen Cai · English.",
  url: "PASTE_THE_COMPLETE_SHARED_DRIVE_LINK_HERE",
  download: false
}
```

实际保存前必须把 PASTE_THE_COMPLETE_SHARED_DRIVE_LINK_HERE 换成完整的 https://drive.google.com/... 链接。

对于 Drive 文件，保留 download: false：点击后在新标签页进入 Drive 预览，然后使用 Drive 的下载功能。download: true 仅用于本网站自己的同源文件，例如随包 CSV。浏览器不保证跨站链接上的 download 属性可以强制下载。

保留引号、逗号、括号和反引号。提交到 main 后，GitHub Pages 自动更新。

## 7. 添加正文、章节和模块

- 全局名称和介绍：修改 site-content.js 开头的 name、project、introduction。当前页面中的部分项目品牌文字仍在 index.html 中，需要同步修改；本包已设置为 SmartAgriEdu / AI4AgroIoT。
- 修改示例模块：找到 id: "demo-htp"，修改 title、description、author、prerequisites 和 objectives。
- 修改章节：在 units 数组中修改 title、summary、duration、objectives、body 和 resources。
- 章节 body 是简单 HTML，可使用 <h2>、<p>、<ul>、<li> 等标签。由可信内容维护者编写，避免粘贴脚本。
- 添加章节：复制一个完整的 unit 对象放在 units 数组里，分配唯一 id，例如 lu03；对象之间保留逗号。
- 修改五个占位模块：文件底部用 [2,3,4,5,6].map(...) 生成。正式填充时，将这个展开表达式整体替换为五个模块对象，结构参照第一个示例模块。
- 保持 demo-htp 这个示例 ID，除非你也同步更改 index.html 内指向它的两处入口链接。
- 当前首页“6 module spaces / 2 sample learning units”等演示统计文字位于 index.html；扩充内容时需要同步更新。

不需要一次填完六个模块。给 Oana 演示时，先把一个模块中的真实资料连接起来即可。

## 8. 教师日常更新的分工

| 人员 | 负责内容 |
|---|---|
| 教师 | 在对应 Drive 文件夹上传和维护资料，把新链接交给维护人 |
| 网站维护人 | 更新 site-content.js 的资料列表，提交至 main |
| 学生 / Oana | 通过已发布网站浏览，点击资料预览或下载 |

仅上传新文件到 Drive，不会自动在网站资料列表增加项目；需要维护人添加链接。教师不用 GitHub 账号也可以通过这种分工贡献资料。

## 9. 发布后检查

- 使用未登录 Google 的无痕窗口打开网站。
- 点击演示模块，展开全部章节。
- 打开在线阅读，测试上一层返回和下一章节。
- 测试示例 CSV 能下载。
- 测试你自己的 Drive 文件可预览和下载，没有意外的 Request access。
- 缩窄窗口或用手机检查布局。
- 只给 Oana 分享 GitHub Pages 的 Visit site 链接，不是仓库地址。

## 常见问题

| 现象 | 检查方法 |
|---|---|
| 首页 404 | 等待部署；确认 main + /(root)，index.html 在根目录 |
| 首页出现 README，而不是设计页面 | index.html 未上传到正确的发布目录 |
| 空白或脚本报错 | 确认 site-content.js 与 index.html 同级；检查编辑时的逗号、引号、反引号 |
| 点击某资料出现 Request access | 检查那个 Drive 文件自身及其父文件夹的访问权限 |
| 更新后还显示旧页面 | 查看 Actions 是否部署成功，然后 Ctrl+F5 刷新 |
| 示例图片或文件 404 | 保留 resources 文件夹位置；文件名大小写需要一致 |
| 期待在线上传但找不到按钮 | 本原型使用 Drive 上传，网站不提供上传后台 |

## 官方操作参考

- GitHub Pages 创建：https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- 配置发布来源：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- 上传文件：https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- Drive 共享：https://support.google.com/drive/answer/2494822?hl=en

文档日期：2026-12-17。界面按钮名称可能因 GitHub / Google 更新略有变化。
