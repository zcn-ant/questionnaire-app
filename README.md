# 课前摸底问卷收集系统

《拥抱AI 赋能未来》培训课前问卷，部署到 Railway 后公网可访问。

## 部署到 Railway

1. 把这个目录推到你自己的 GitHub 仓库
2. 打开 [railway.app](https://railway.app)，用 GitHub 登录
3. 点击 **New Project** → **Deploy from GitHub repo**
4. 选择这个仓库
5. Railway 自动检测 Node.js 并部署，完成后得到一个 `https://xxx.up.railway.app` 地址

## 本地运行

```bash
npm install
npm start
```

打开 http://localhost:3456 填写问卷，http://localhost:3456/results 查看结果。
