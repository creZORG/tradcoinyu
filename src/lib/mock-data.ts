export const chartData = [
    { name: 'Jan', points: 400 },
    { name: 'Feb', points: 300 },
    { name: 'Mar', points: 600 },
    { name: 'Apr', points: 800 },
    { name: 'May', points: 500 },
    { name: 'Jun', points: 700 },
    { name: 'Jul', points: 1337 },
  ];
  
export const recentActivities = [
    { description: "Completed 'Follow on Twitter' task", points: 50, time: "2h ago" },
    { description: "Joined the Discord community", points: 100, time: "1d ago" },
    { description: "Deployed a testnet contract", points: 500, time: "3d ago" },
];

export const leaderboardData = [
    { rank: 1, name: "Satoshi", points: 13370, avatar: "/avatars/01.png" },
    { rank: 2, name: "Vitalik", points: 12500, avatar: "/avatars/02.png" },
    { rank: 3, name: "Gavin", points: 11800, avatar: "/avatars/03.png" },
    { rank: 4, name: "Charles", points: 11200, avatar: "/avatars/04.png" },
    { rank: 5, name: "Anatoly", points: 10500, avatar: "/avatars/05.png" },
    { rank: 6, name: "Silvio", points: 9800, avatar: "/avatars/06.png" },
    { rank: 7, name: "Justin", points: 9200, avatar: "/avatars/07.png" },
    { rank: 8, name: "Emin", points: 8500, avatar: "/avatars/08.png" },
    { rank: 9, name: "Sergey", points: 7800, avatar: "/avatars/09.png" },
    { rank: 10, name: "Andre", points: 7100, avatar: "/avatars/10.png" },
];

export const tasks = [
    {
      category: "Community",
      icon: "Community",
      items: [
        { title: "Join our Discord", points: 100, completed: true, href: "#" },
        { title: "Follow on Twitter", points: 50, completed: true, href: "#" },
        { title: "Retweet our announcement", points: 75, completed: false, href: "#" },
        { title: "Participate in a governance poll", points: 150, completed: false, href: "#" },
      ]
    },
    {
      category: "Testnet",
      icon: "Testnet",
      items: [
        { title: "Request testnet funds", points: 200, completed: false, href: "#" },
        { title: "Deploy a smart contract", points: 500, completed: true, href: "#" },
        { title: "Make a transaction", points: 100, completed: false, href: "#" },
        { title: "Report a bug", points: 1000, completed: false, href: "#" },
      ]
    },
    {
      category: "Content Creation",
      icon: "Content Creation",
      items: [
        { title: "Write a thread about TradCoin", points: 750, completed: false, href: "#" },
        { title: "Create a short video explainer", points: 1500, completed: false, href: "#" },
        { title: "Design a meme", points: 250, completed: false, href: "#" },
      ]
    }
  ];
