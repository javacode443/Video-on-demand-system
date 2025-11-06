const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '视频信息',
					icon: 'icon-common1',
					child:[
						{
							name:'视频信息',
							url:'/index/shipinxinxiList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "视频点播系统设计与实现"
        } 
    }
}
export default config
