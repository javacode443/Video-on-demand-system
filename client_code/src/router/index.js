import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import shipinleixingList from '@/views/pages/shipinleixing/list'
import shipinleixingDetail from '@/views/pages/shipinleixing/formModel'
import shipinleixingAdd from '@/views/pages/shipinleixing/formAdd'
import shipinxinxiList from '@/views/pages/shipinxinxi/list'
import shipinxinxiDetail from '@/views/pages/shipinxinxi/formModel'
import shipinxinxiAdd from '@/views/pages/shipinxinxi/formAdd'
import storeupList from '@/views/pages/storeup/list'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'shipinleixingList',
			component: shipinleixingList
		}, {
			path: 'shipinleixingDetail',
			component: shipinleixingDetail
		}, {
			path: 'shipinleixingAdd',
			component: shipinleixingAdd
		}
		, {
			path: 'shipinxinxiList',
			component: shipinxinxiList
		}, {
			path: 'shipinxinxiDetail',
			component: shipinxinxiDetail
		}, {
			path: 'shipinxinxiAdd',
			component: shipinxinxiAdd
		}
		, {
			path: 'storeupList',
			component: storeupList
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
