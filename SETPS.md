# ev2element-plus

```bash

# mkdir weather-app
# cd weather-app
npm init -y
# 安装根目录依赖（用于同时启动前后端）
npm install concurrently --save-dev

# 创建client目录并安装前端依赖
# mkdir client
# cd client
npm init -y
npm install vue@next @vue/compiler-sfc element-plus pinia axios
npm install --save-dev webpack webpack-cli webpack-dev-server vue-loader style-loader css-loader postcss-loader tailwindcss autoprefixer html-webpack-plugin

# 创建server目录并安装后端依赖
# cd ..
# mkdir server
cd server
npm init -y
npm install express cors axios

npm run install-all
npm run dev

```
