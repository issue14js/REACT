import React from 'react'
import Card from '../components/Card'
  



const App = () => {
      const users = [
  {
    username: "alex_morgan",
    avatar: "https://picsum.photos/seed/user1/800/500",
    logo: "https://logo.clearbit.com/google.com",
    bio: "Sharing moments, ideas, and creativity.",
    likes: 1240,
    posts: 56,
    views: 18900
  },
  {
    username: "sophia_lee",
    avatar: "https://picsum.photos/seed/user2/800/500",
    logo: "https://logo.clearbit.com/apple.com",
    bio: "Design, lifestyle, and daily inspiration.",
    likes: 980,
    posts: 42,
    views: 14320
  },
  {
    username: "daniel_k",
    avatar: "https://picsum.photos/seed/user3/800/500",
    logo: "https://logo.clearbit.com/adidas.com",
    bio: "Fitness, focus, and personal growth.",
    likes: 1760,
    posts: 78,
    views: 25400
  },
  {
    username: "emma_watson",
    avatar: "https://picsum.photos/seed/user4/800/500",
    logo: "https://logo.clearbit.com/spotify.com",
    bio: "Music lover and story collector.",
    likes: 2100,
    posts: 91,
    views: 33210
  },
  {
    username: "michael_j",
    avatar: "https://picsum.photos/seed/user5/800/500",
    logo: "https://logo.clearbit.com/tesla.com",
    bio: "Technology, cars, and innovation.",
    likes: 1540,
    posts: 63,
    views: 22100
  },
  {
    username: "olivia_brown",
    avatar: "https://picsum.photos/seed/user6/800/500",
    logo: "https://logo.clearbit.com/github.com",
    bio: "Code, coffee, and clean UI.",
    likes: 870,
    posts: 35,
    views: 11980
  },
  {
    username: "ryan_smith",
    avatar: "https://picsum.photos/seed/user7/800/500",
    logo: "https://logo.clearbit.com/nike.com",
    bio: "Always moving forward.",
    likes: 1990,
    posts: 88,
    views: 30140
  },
  {
    username: "isabella_r",
    avatar: "https://picsum.photos/seed/user8/800/500",
    logo: "https://logo.clearbit.com/firefox.com",
    bio: "Exploring ideas and digital art.",
    likes: 1320,
    posts: 59,
    views: 18760
  },
  {
    username: "noah_wilson",
    avatar: "https://picsum.photos/seed/user9/800/500",
    logo: "https://logo.clearbit.com/amazon.com",
    bio: "Building things that matter.",
    likes: 1680,
    posts: 71,
    views: 24890
  },
  {
    username: "mia_johnson",
    avatar: "https://picsum.photos/seed/user10/800/500",
    logo: "https://logo.clearbit.com/meta.com",
    bio: "Life, travel, and real moments.",
    likes: 1450,
    posts: 66,
    views: 21340
  }
];

  return (
        <div className="flex flex-wrap justify-center items-center gap-4 bg-black w-full h-lvh">
      {users.map((item)=>{
        return <Card item ={item}/>
      }
      )}

    </div>
  )
}
 
export default App
