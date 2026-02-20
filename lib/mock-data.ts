export interface User {
  id: string
  name: string
  username: string
  avatar: string
  balance: number
  earned: number
  trustScore: number
  followers: number
  following: number
  verified: boolean
}

export interface Post {
  id: string
  user: User
  image?: string
  caption: string
  totalPaid: number
  paidBy: number
  comments: number
  shares: number
  timestamp: string
  isPremium: boolean
  premiumPrice?: number
  hasHiddenMoney: boolean
  hiddenAmount?: number
  hiddenClue?: string
}

export interface LoanRequest {
  id: string
  user: User
  amount: number
  funded: number
  purpose: string
  interest: number
  dueDate: string
  backers: number
  status: "active" | "funded" | "repaid"
}

export interface Transaction {
  id: string
  type: "sent" | "received" | "hidden_found" | "premium" | "loan"
  amount: number
  user: User
  description: string
  timestamp: string
}

export const currentUser: User = {
  id: "me",
  name: "Alex Rivera",
  username: "@alexrivera",
  avatar: "/images/avatar-4.jpg",
  balance: 2847.50,
  earned: 12450.00,
  trustScore: 92,
  followers: 3240,
  following: 891,
  verified: true,
}

export const users: User[] = [
  {
    id: "1",
    name: "Sofia Chen",
    username: "@sofiac",
    avatar: "/images/avatar-1.jpg",
    balance: 5120.00,
    earned: 34200.00,
    trustScore: 97,
    followers: 45200,
    following: 312,
    verified: true,
  },
  {
    id: "2",
    name: "Marcus Johnson",
    username: "@marcusj",
    avatar: "/images/avatar-2.jpg",
    balance: 1890.00,
    earned: 8900.00,
    trustScore: 88,
    followers: 12800,
    following: 543,
    verified: true,
  },
  {
    id: "3",
    name: "Luna Reyes",
    username: "@lunarey",
    avatar: "/images/avatar-3.jpg",
    balance: 3210.00,
    earned: 21500.00,
    trustScore: 94,
    followers: 28400,
    following: 678,
    verified: true,
  },
]

export const posts: Post[] = [
  {
    id: "p1",
    user: users[0],
    image: "/images/post-1.jpg",
    caption: "Just discovered the most hidden gem in Bali. The locals call it Paradise Cove - and honestly? They're right. Drop a Pay if you want the exact GPS coordinates.",
    totalPaid: 1247.50,
    paidBy: 342,
    comments: 89,
    shares: 56,
    timestamp: "2h",
    isPremium: false,
    hasHiddenMoney: true,
    hiddenAmount: 50.00,
    hiddenClue: "Double tap the waves",
  },
  {
    id: "p2",
    user: users[1],
    image: "/images/post-2.jpg",
    caption: "My morning routine that helped me generate $5k in passive income this month. The key? Consistency and these 3 tools I can't live without.",
    totalPaid: 892.00,
    paidBy: 215,
    comments: 134,
    shares: 78,
    timestamp: "4h",
    isPremium: true,
    premiumPrice: 2.99,
    hasHiddenMoney: false,
  },
  {
    id: "p3",
    user: users[2],
    image: "/images/post-3.jpg",
    caption: "This recipe changed everything. Secret ingredient? Love (and truffle oil). Full recipe available for supporters only.",
    totalPaid: 567.00,
    paidBy: 178,
    comments: 67,
    shares: 34,
    timestamp: "6h",
    isPremium: false,
    hasHiddenMoney: true,
    hiddenAmount: 25.00,
    hiddenClue: "Find the hidden truffle",
  },
]

export const loanRequests: LoanRequest[] = [
  {
    id: "l1",
    user: users[1],
    amount: 500,
    funded: 375,
    purpose: "Camera upgrade for better content creation",
    interest: 3,
    dueDate: "Mar 15, 2026",
    backers: 12,
    status: "active",
  },
  {
    id: "l2",
    user: users[2],
    amount: 200,
    funded: 200,
    purpose: "Cooking masterclass enrollment",
    interest: 2,
    dueDate: "Apr 1, 2026",
    backers: 8,
    status: "funded",
  },
  {
    id: "l3",
    user: users[0],
    amount: 1000,
    funded: 450,
    purpose: "Travel vlog equipment for Southeast Asia series",
    interest: 4,
    dueDate: "May 20, 2026",
    backers: 15,
    status: "active",
  },
]

export const transactions: Transaction[] = [
  {
    id: "t1",
    type: "received",
    amount: 5.00,
    user: users[0],
    description: "Paid your sunset photo",
    timestamp: "12m ago",
  },
  {
    id: "t2",
    type: "sent",
    amount: 2.99,
    user: users[1],
    description: "Unlocked premium post",
    timestamp: "1h ago",
  },
  {
    id: "t3",
    type: "hidden_found",
    amount: 25.00,
    user: users[2],
    description: "Found hidden money!",
    timestamp: "3h ago",
  },
  {
    id: "t4",
    type: "received",
    amount: 15.00,
    user: users[0],
    description: "Paid your travel tips",
    timestamp: "5h ago",
  },
  {
    id: "t5",
    type: "loan",
    amount: 50.00,
    user: users[1],
    description: "Backed camera fund",
    timestamp: "1d ago",
  },
  {
    id: "t6",
    type: "received",
    amount: 3.50,
    user: users[2],
    description: "Paid your recipe post",
    timestamp: "1d ago",
  },
]

export const topCreators = [
  { rank: 1, user: users[0], weeklyEarnings: 4520.00 },
  { rank: 2, user: users[2], weeklyEarnings: 3180.00 },
  { rank: 3, user: users[1], weeklyEarnings: 2340.00 },
]

export interface HiddenDrop {
  id: string
  lat: number
  lng: number
  amount: number
  clue: string
  user: User
  radius: number // meters
  claimed: boolean
  expiresIn: string
  type: "cash" | "gift" | "challenge"
}

export const hiddenDrops: HiddenDrop[] = [
  {
    id: "hd1",
    lat: 40.7580,
    lng: -73.9855,
    amount: 50.00,
    clue: "Where the lights never sleep and Broadway dreams come alive",
    user: users[0],
    radius: 100,
    claimed: false,
    expiresIn: "2h 34m",
    type: "cash",
  },
  {
    id: "hd2",
    lat: 40.7484,
    lng: -73.9857,
    amount: 25.00,
    clue: "Stand where the Empire touches the sky",
    user: users[1],
    radius: 75,
    claimed: false,
    expiresIn: "5h 12m",
    type: "cash",
  },
  {
    id: "hd3",
    lat: 40.7614,
    lng: -73.9776,
    amount: 100.00,
    clue: "Modern art meets modern money",
    user: users[2],
    radius: 120,
    claimed: false,
    expiresIn: "1h 05m",
    type: "gift",
  },
  {
    id: "hd4",
    lat: 40.7527,
    lng: -73.9772,
    amount: 15.00,
    clue: "Grand arrivals and departures, but the treasure stays",
    user: users[0],
    radius: 80,
    claimed: true,
    expiresIn: "0m",
    type: "cash",
  },
  {
    id: "hd5",
    lat: 40.7489,
    lng: -73.9680,
    amount: 200.00,
    clue: "Complete 50 pushups at this spot. Film it. Earn it.",
    user: users[2],
    radius: 150,
    claimed: false,
    expiresIn: "12h 00m",
    type: "challenge",
  },
  {
    id: "hd6",
    lat: 40.7549,
    lng: -73.9840,
    amount: 35.00,
    clue: "Where shows begin and curtains rise nightly",
    user: users[1],
    radius: 60,
    claimed: false,
    expiresIn: "8h 45m",
    type: "cash",
  },
  {
    id: "hd7",
    lat: 40.7644,
    lng: -73.9723,
    amount: 75.00,
    clue: "Walk above the city on abandoned rails",
    user: users[0],
    radius: 200,
    claimed: false,
    expiresIn: "3h 20m",
    type: "gift",
  },
  {
    id: "hd8",
    lat: 40.7411,
    lng: -73.9897,
    amount: 500.00,
    clue: "Post a creative video at the iron building. Most likes wins.",
    user: users[2],
    radius: 90,
    claimed: false,
    expiresIn: "23h 59m",
    type: "challenge",
  },
]
