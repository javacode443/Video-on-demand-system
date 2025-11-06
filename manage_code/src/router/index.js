	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import yonghu from '@/views/yonghu/list'
	import shipinxinxi from '@/views/shipinxinxi/list'
	import shipinleixing from '@/views/shipinleixing/list'
	import discussshipinxinxi from '@/views/discussshipinxinxi/list'
	import storeup from '@/views/storeup/list'
	import config from '@/views/config/list'
	import users from '@/views/users/list'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/shipinxinxi',
			name: '视频信息',
			component: shipinxinxi
		}
		,{
			path: '/shipinleixing',
			name: '视频类型',
			component: shipinleixing
		}
		,{
			path: '/discussshipinxinxi',
			name: '视频信息评论评论',
			component: discussshipinxinxi
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
