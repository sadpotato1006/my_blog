// 友情链接数据配置
// 用于管理友情链接页面的数据

export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	siteurl: string;
	description?: string;
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "wamingmo",
		imgurl: "/assets/friend/wamingmo.jpg",
		siteurl: "https://wamingmo.github.io/",
		description: "碎碎念",
	},
	{
		id: 2,
		title: "Radiqal",
		imgurl: "https://avatars.githubusercontent.com/u/79498706?v=4",
		siteurl: "https://radiqalo.github.io",
		description: "watching for file changes...",
	},
];

// 获取所有友情链接数据
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
