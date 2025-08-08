# 脑训练课程管理系统 - Windows 安装部署手册

## 1. 环境准备

在开始安装前，请确保您的Windows系统已安装以下软件：

- [Node.js](https://nodejs.org/) (建议版本 16.x 或更高，选择LTS版本)
- [MySQL](https://dev.mysql.com/downloads/installer/) (建议版本 8.0 或更高)
- [Git](https://git-scm.com/download/win) (可选，用于版本控制)
- [PowerShell 7+](https://docs.microsoft.com/zh-cn/powershell/scripting/install/installing-powershell-on-windows?view=powershell-7.2) (推荐，提供更好的命令行体验)

## 2. 项目获取

### 2.1 通过Git克隆（推荐）
打开PowerShell，执行以下命令：

```powershell
# 创建项目目录
mkdir -p d:\trae\ZHX
cd d:\trae\ZHX

# 克隆代码仓库（替换为实际仓库URL）
git clone [仓库URL] brain-training-class-tracker
cd brain-training-class-tracker
```

### 2.2 手动复制
如果已有项目文件，直接复制到以下路径：
```
d:\trae\ZHX\brain-training-class-tracker
```

## 3. 配置设置

### 3.1 创建环境变量文件

在项目根目录下创建 `.env` 文件，并添加以下内容：

```env
# 数据库配置
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=您的MySQL密码
DB_NAME=brain_training_tracker
DB_PORT=3306

# 服务器配置
PORT=8080
SESSION_SECRET=your_secret_key_here

# 环境模式 (development/production)
NODE_ENV=development
```

请根据您的实际情况修改上述配置，尤其是 `DB_PASSWORD` 和 `SESSION_SECRET`。

## 4. 安装依赖

打开PowerShell，进入项目根目录，执行以下命令安装依赖：

```powershell
cd d:\trae\ZHX\brain-training-class-tracker
npm install
```

### 4.1 解决依赖安装问题
如果遇到网络问题，可以使用淘宝NPM镜像：
```powershell
npm install --registry=https://registry.npm.taobao.org
```

如果安装失败，尝试清除npm缓存后重试：
```powershell
npm cache clean --force
npm install
```

## 5. 数据库初始化

### 5.1 创建数据库和表

执行以下命令初始化数据库：

```bash
node init_db.js
```

此命令将：
- 创建数据库
- 创建必要的表结构
- 添加默认用户 (用户名: zhx, 密码: 123456)

### 5.2 验证数据库连接

数据库初始化脚本会自动测试连接。如果看到 "数据库连接成功" 和 "数据库初始化完成" 的消息，则表示数据库设置成功。

## 6. 启动项目

### 6.1 开发模式启动

如果您是开发人员，可以使用以下命令启动项目（带有自动重启功能）：

```bash
npm run dev
```

### 6.2 生产模式启动

对于生产环境，使用以下命令：

```bash
npm start
```

## 7. 访问项目

项目启动后，打开浏览器，访问以下地址：

```
http://localhost:8080
```

使用默认账号登录：
- 用户名: zhx
- 密码: 123456

## 8. 常见问题排查

### 8.1 数据库连接失败

- 检查 `.env` 文件中的数据库配置是否正确
- 确保 MySQL 服务正在运行
- 确保数据库用户具有足够的权限

### 8.2 端口占用

如果提示端口被占用，可以修改 `.env` 文件中的 `PORT` 配置，使用其他空闲端口。

### 8.3 依赖安装失败

- 确保您的网络连接正常
- 尝试清除 npm 缓存：`npm cache clean --force` 后重新安装

### 8.4 启动后无法访问页面

- 检查服务器是否成功启动
- 检查防火墙设置，确保端口已开放
- 尝试清除浏览器缓存或使用无痕模式访问

## 9. 部署到生产环境

### 9.1 Windows服务器要求
- 操作系统：Windows Server 2019/2022 或 Windows 10/11 专业版
- CPU：至少 2 核
- 内存：至少 4GB RAM
- 存储：至少 20GB 可用空间
- 网络：确保 80/443/8080 端口开放（可在防火墙中配置）

### 9.2 生产环境软件安装

#### 9.2.1 安装Node.js
1. 访问 [Node.js官网](https://nodejs.org/)
2. 下载并安装LTS版本（建议16.x或更高）
3. 安装时勾选"Add to PATH"选项
4. 验证安装：
   ```powershell
   node -v
   npm -v
   ```

#### 9.2.2 安装MySQL
1. 下载 [MySQL Installer](https://dev.mysql.com/downloads/installer/)
2. 运行安装程序，选择"Server only"或"Developer Default"
3. 设置root密码并记住
4. 确保MySQL服务设置为自动启动
5. 验证安装：
   ```powershell
   mysql -u root -p
   ```

#### 9.2.3 安装PM2（进程管理）
```powershell
npm install -g pm2
# 将PM2添加到系统环境变量
setx PATH "%PATH%;%APPDATA%\npm"
```

#### 9.2.4 安装IIS（可选，作为反向代理）
1. 打开"控制面板" > "程序" > "程序和功能" > "启用或关闭Windows功能"
2. 勾选"Internet Information Services"及以下组件：
   - Web管理工具
   - World Wide Web服务 > 应用程序开发功能 > CGI
3. 点击确定安装

#### 9.2.5 安装Git（可选）
1. 下载 [Git for Windows](https://git-scm.com/download/win)
2. 运行安装程序，保持默认选项即可

### 9.3 代码部署

#### 9.3.1 本地代码准备
确保您的代码已完成测试并准备好部署：
```powershell
# 在开发机器上
cd d:\trae\ZHX\brain-training-class-tracker
# 确保代码已提交
git status
```

#### 9.3.2 复制代码到生产服务器

**方法1：使用远程桌面复制**
1. 通过远程桌面连接到生产服务器
2. 将本地 `d:\trae\ZHX\brain-training-class-tracker` 文件夹复制到服务器的 `d:\apps\brain-training-class-tracker`

**方法2：使用PowerShell复制**
```powershell
# 在本地机器上
$sourcePath = "d:\trae\ZHX\brain-training-class-tracker"
$destinationPath = "\\server-ip\d$\apps\brain-training-class-tracker"
Copy-Item -Path $sourcePath -Destination $destinationPath -Recurse -Force
```

#### 9.3.3 登录到生产服务器
使用远程桌面或PowerShell：
```powershell
# 远程PowerShell（需要在服务器上启用WinRM）
Enter-PSSession -ComputerName server-ip -Credential (Get-Credential)
cd d:\apps\brain-training-class-tracker
```

### 9.4 生产环境配置

#### 9.4.1 创建环境变量文件
在生产服务器上，创建并配置.env文件：
```powershell
cd d:\apps\brain-training-class-tracker
# 创建.env文件
New-Item -ItemType File -Name .env
# 编辑.env文件（可使用notepad）
notepad .env
```

添加以下内容到.env文件：
```env
# 数据库配置
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=您的MySQL密码
DB_NAME=brain_training_tracker
DB_PORT=3306

# 服务器配置
PORT=8080
SESSION_SECRET=your_production_secret_key_here

# 环境模式
NODE_ENV=production
```

#### 9.4.2 安装生产依赖
```powershell
npm install --production
```

#### 9.4.3 初始化数据库
```powershell
node init_db.js
```

#### 9.4.4 配置Windows防火墙
开放应用所需端口：
```powershell
# 以管理员身份运行PowerShell
# 开放8080端口
New-NetFirewallRule -DisplayName "BrainTrainingApp-8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow
# 如果使用80/443端口
New-NetFirewallRule -DisplayName "BrainTrainingApp-80" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
New-NetFirewallRule -DisplayName "BrainTrainingApp-443" -Direction Inbound -Protocol TCP -LocalPort 443 -Action Allow
```

### 9.5 使用PM2管理应用

#### 9.5.1 创建PM2配置文件
```powershell
cd d:\apps\brain-training-class-tracker
New-Item -ItemType File -Name ecosystem.config.js
notepad ecosystem.config.js
```

添加以下内容：
```javascript
module.exports = {
  apps: [{
    name: 'brain-training-app',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
    },
    watch: false,
    max_memory_restart: '1G',
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    merge_logs: true
  }]
};
```

#### 9.5.2 创建日志目录
```powershell
mkdir logs
```

#### 9.5.3 启动应用
```powershell
npm install -g pm2
npm install --production
npm install pm2-windows-startup -g
npm install pm2-logrotate -g

# 设置PM2开机自启动
pm-startup install
pm-startup enable

# 启动应用
pm start

# 或者使用PM2启动
npm install -g pm2
npm install --production
npm install pm2-windows-startup -g
npm install pm2-logrotate -g
pm2-startup install
pm2-startup enable
pm2 start ecosystem.config.js

# 或者使用PM2直接启动
pm2 start server.js

# 保存PM2进程列表
pm save
```

#### 9.5.4 PM2常用命令
```powershell
# 查看应用状态
pm2 status

# 查看详细列表
pm2 list

# 重启应用
pm2 restart brain-training-app

# 停止应用
pm2 stop brain-training-app

# 查看日志
pm2 logs brain-training-app
pm2 logs brain-training-app --lines 100
```

### 9.6 配置IIS作为反向代理（可选）

1. **安装URL重写模块**：
   - 下载并安装 [URL Rewrite](https://www.iis.net/downloads/microsoft/url-rewrite)
   - 下载并安装 [Application Request Routing](https://www.iis.net/downloads/microsoft/application-request-routing)

2. **创建网站**：
   - 打开IIS管理器
   - 右键点击"网站" > "添加网站"
   - 站点名称：BrainTrainingApp
   - 物理路径：`d:\apps\brain-training-class-tracker\public`
   - 绑定：http，端口80

3. **配置反向代理**：
   - 选择新创建的网站
   - 双击"URL重写"
   - 点击"添加规则" > "空白规则"
   - 名称：ReverseProxy
   - 模式：`(.*)`
   - 操作类型：重写
   - 重写URL：`http://localhost:8080/{R:1}`
   - 勾选"停止处理后续规则"
   - 应用更改

### 9.7 自动备份策略

```powershell
# 创建备份脚本 backup.ps1
New-Item -ItemType File -Name backup.ps1 -Path d:\scripts
notepad d:\scripts\backup.ps1
```

添加以下内容到backup.ps1：
```powershell
# 数据库备份
$timestamp = Get-Date -Format "yyyyMMddHHmmss"
$backupPath = "d:\backups\db_$timestamp.sql"
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqldump.exe" -u root -p"您的密码" brain_training_tracker > $backupPath

# 注意：请根据您的MySQL实际安装路径调整mysqldump.exe路径
# 常见默认路径：
# - MySQL 8.0: C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqldump.exe
# - XAMPP: C:\xampp\mysql\bin\mysqldump.exe
# - WAMP: C:\wamp64\bin\mysql\mysql8.0.31\bin\mysqldump.exe

# 压缩备份
Compress-Archive -Path $backupPath -DestinationPath "$backupPath.zip"
Remove-Item -Path $backupPath

# 代码备份
$codeBackupPath = "d:\backups\code_$timestamp.zip"
Compress-Archive -Path "d:\apps\brain-training-class-tracker\*" -DestinationPath $codeBackupPath

# 删除7天前的备份
Get-ChildItem -Path d:\backups -Recurse -File | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-7) } | Remove-Item -Force
```

设置定时任务：
```powershell
# 以管理员身份运行
$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-File d:\scripts\backup.ps1"
$trigger = New-ScheduledTaskTrigger -Daily -At 2:00am
$principal = New-ScheduledTaskPrincipal -UserID "NT AUTHORITY\SYSTEM" -LogonType ServiceAccount -RunLevel Highest
Register-ScheduledTask -TaskName "BrainTrainingBackup" -Action $action -Trigger $trigger -Principal $principal
```

## 10. 维护与监控

### 10.1 日常维护
- 定期检查应用日志：`d:\apps\brain-training-class-tracker\logs`
- 定期检查服务器资源使用情况
- 每月更新Node.js和依赖包

### 10.2 性能监控
- 使用Windows任务管理器监控CPU和内存使用
- 考虑使用 [PM2 Plus](https://pm2.io/plus/) 进行高级监控

### 10.3 故障排查
- 检查应用日志：`npm logs brain-training-app`
- 检查数据库连接：测试MySQL连接
- 检查端口占用：`netstat -ano | findstr :8080`
- 重启应用：`npm restart brain-training-app`

   编辑ecosystem.config.js文件，添加以下内容：
   ```javascript
   module.exports = {
     apps: [
       {
         name: 'brain-training-class-tracker',
         script: 'server.js',
         instances: 'max',
         exec_mode: 'cluster',
         env: {
           NODE_ENV: 'production',
           PORT: 8080
         },
         env_production: {
           NODE_ENV: 'production',
           PORT: 8080
         },
         watch: false,
         max_memory_restart: '1G',
         log_date_format: 'YYYY-MM-DD HH:mm:ss'
       }
     ]
   };
   ```

3. **启动应用**：
   ```bash
   pm2 start ecosystem.config.js --env production
   ```

4. **设置PM2开机自启**：
   ```bash
   pm2 startup
   pm2 save
   ```

### 9.5 配置Nginx反向代理（可选）

1. **安装Nginx**：
   ```bash
   # Ubuntu
   sudo apt update
   sudo apt install nginx
   
   # CentOS
   sudo yum install nginx
   ```

2. **创建Nginx配置文件**：
   ```bash
   sudo nano /etc/nginx/sites-available/brain-training-class-tracker
   ```

   添加以下内容：
   ```nginx
   server {
     listen 80;
     server_name your-domain.com www.your-domain.com;

     location / {
       proxy_pass http://localhost:8080;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

3. **启用配置**：
   ```bash
   sudo ln -s /etc/nginx/sites-available/brain-training-class-tracker /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

### 9.6 配置HTTPS（推荐）

1. **安装Certbot**：
   ```bash
   # Ubuntu
   sudo apt install certbot python3-certbot-nginx
   
   # CentOS
   sudo yum install certbot python3-certbot-nginx
   ```

2. **获取SSL证书**：
   ```bash
   sudo certbot --nginx -d your-domain.com -d www.your-domain.com
   ```

### 9.7 定期备份数据库

创建备份脚本：
```bash
#!/bin/bash

# 备份数据库
BACKUP_DIR="/path/to/backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
FILENAME="brain_training_tracker_backup_$TIMESTAMP.sql"

mkdir -p $BACKUP_DIR

sudo mysqldump -u prod_user -pstrong_password brain_training_tracker > $BACKUP_DIR/$FILENAME

# 压缩备份文件
gzip $BACKUP_DIR/$FILENAME

# 删除7天前的备份
find $BACKUP_DIR -type f -name "*.sql.gz" -mtime +7 -delete
```

设置定时任务：
```bash
# 每天凌晨2点执行备份
crontab -e
0 2 * * * /path/to/backup_script.sh
```

### 9.8 生产环境安全建议

1. 定期更新系统和依赖包
2. 使用防火墙限制访问
3. 禁用root用户直接登录
4. 定期更改密码
5. 启用日志监控
6. 关闭不必要的服务

希望本手册能帮助您顺利安装和部署系统。如有其他问题，请联系技术支持。