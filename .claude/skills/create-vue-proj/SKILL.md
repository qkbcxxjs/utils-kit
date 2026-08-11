---
name: create-vue-proj
description: 创建一份 vue 的开发框架，当前创建的开发框架为纯前端，无后端数据申请。
---

# 技术栈

- vue 3
- vite
- TypeScript 语法
- pinia (已安装)
- router (已安装)
- css

note: 不使用 css 预处理器，不使用 element-plus 等类似组件库，无后端请求

# 适配

- 电脑端
- 全屏
- 字体大小、间距、留白、圆角、线宽、阴影等尺寸随电脑浏览器视口宽度缩放

# 项目布局

- src/
	- assets/
		- styles/
			- index.css
			- reset.css
			- variables.css
			- resposive.css
			- themes.css
			- components.css
		- images/
			- logo
			- function
			- button
	- components
		- base/
		- layout/
		- blocks/
	- router/
	- stores/
	- views/
		- HomeView.vue
		- FunctionImagesToPdf.vue
		- FunctionWebAddress.vue
		- more vue file of vue

其余 main.ts 等文件按照项目结构调整同步更新内容。

# git

当提示词中出现：“please git to github" 时，才执行以下 git 操作，否则不执行

## master 分支

- git add .
- git commit -m "提交注释"
- git push -u github-utils-kit master

## page-v1 分支

- git subtree push --prefix dist github-utils-kit page-v1