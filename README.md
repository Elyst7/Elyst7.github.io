# Chen 的个人博客

纯静态 GitHub Pages 站点，无需安装依赖或构建。

## 部署
1. 在 GitHub 创建公开仓库（例如 blog），初始化 main 分支。
2. 将 ZIP 解压，将里面的文件及 admin、data 文件夹上传到仓库根目录。务必保留 .nojekyll（如果网页上传遗漏，可在 GitHub 新建这个空文件）。不要把整个外层文件夹作为子目录上传。
3. 仓库 Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save。
4. 等待部署完成，在 Pages 页面点击 Visit site。首页通常为 https://你的用户名.github.io/blog/ ，后台在其后加 admin/。

## 后台
用户名 admin，初始密码 Chen1077。这个密码只是客户端入口校验，不是服务器认证；公开源码中的哈希可以被离线猜测，也可以绕过入口界面。不要将此密码用于其他账户。真正的写入认证是 GitHub 令牌。

在 https://github.com/settings/personal-access-tokens/new 创建 Fine-grained personal access token，选定你的博客仓库，Repository permissions → Contents → Read and write，设置合理有效期。进入后台，确认仓库名和 main 分支，粘贴令牌并连接。令牌只留在页面内存，不写入本地存储或仓库；刷新或退出后需重新输入。不要公开分享令牌。

写标题、正文、分类、标签，选择图片或视频，点击发布。文章数据写入 data/posts.json，媒体写入 media/。GitHub Pages 重新部署后所有访客可见。草稿是浏览器本地文本数据，未发布的新媒体不会随草稿保存。编辑已发布文章可更新，删除会移除公开索引中的文章，但媒体文件及历史 Git 提交仍存在；如需彻底删除敏感数据需要另行清理 Git 历史和缓存。不要上传隐私内容。支持 PNG/JPEG/WebP/GIF、MP4/WebM，每个文件不超过 10 MiB。建议视频压缩后上传；GitHub Pages 有站点体积及流量限制。文章索引适合小型博客。

## 本地预览
在根目录执行 python -m http.server 8000，访问 http://localhost:8000/ 。不要直接双击 HTML（浏览器会限制 fetch）。公开内容、站名及关于我可通过 index.html 修改。后台正文为安全的纯文本格式，媒体显示于正文后。

## 注意
本方案不提供真正的用户名密码服务器会话，也不支持跨设备同步未发布草稿。要实现这些功能需要独立后端服务。代码已通过 Node JavaScript 语法检查；尚未使用真实 GitHub 账户和令牌完成部署联调。
