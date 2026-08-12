export const INITIAL_USERS = [
  {
    username: "sophia_vibe",
    fullName: "Sophia Martinez",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Digital artist & travel blogger ✨ | Visualizing stories through colors 🎨 | Based in Barcelona 🇪🇸",
    followers: 12400,
    following: 482,
    postsCount: 4
  },
  {
    username: "alex_explore",
    fullName: "Alex Harrison",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Outdoor adventurer 🏕️ | Nature Photographer 📸 | Always searching for the next summit ⛰️",
    followers: 8900,
    following: 312,
    postsCount: 1
  },
  {
    username: "luna_aurora",
    fullName: "Luna Sterling",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Fashion Stylist 👗 | Editorial Shoot director ✨ | Lavender is my favorite color 💜",
    followers: 15600,
    following: 620,
    postsCount: 1
  },
  {
    username: "leo_lens",
    fullName: "Leo Sterling",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Street photographer 🏙️ | Urban architecture lover 🏢 | Capturing moments in monochrome 🎞️",
    followers: 5400,
    following: 198,
    postsCount: 1
  },
  {
    username: "emma_growth",
    fullName: "Emma Watson",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Plant parent 🌿 | Wellness coach 🧘‍♀️ | Healthy habits & mindful living ✨",
    followers: 3200,
    following: 450,
    postsCount: 1
  }
];

export const INITIAL_POSTS = [
  {
    id: "post-1",
    username: "alex_explore",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
    caption: "Woke up at 4 AM for this sunrise. Totally worth the freezing hike! 🌅🏔️ #hiking #sunrise #nature #photography #adventure",
    location: "Swiss Alps, Zermatt",
    timestamp: "2 hours ago",
    likes: 1245,
    isLiked: false,
    comments: [
      {
        id: "c-1",
        username: "sophia_vibe",
        text: "This is breathtaking, Alex! The lighting is magical ✨",
        timestamp: "1 hour ago"
      },
      {
        id: "c-2",
        username: "leo_lens",
        text: "Incredible depth and color. What lens did you use?",
        timestamp: "45 mins ago"
      }
    ]
  },
  {
    id: "post-2",
    username: "luna_aurora",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    image: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=800&q=80",
    caption: "Midnight stroll through the neon streets. Tokyo is a dream that never sleeps 🏮🏙️ #tokyo #neon #cyberpunk #streetwear",
    location: "Shinjuku, Tokyo",
    timestamp: "5 hours ago",
    likes: 852,
    isLiked: true,
    comments: [
      {
        id: "c-3",
        username: "emma_growth",
        text: "Wow, this looks like a scene from a movie!",
        timestamp: "3 hours ago"
      }
    ]
  },
  {
    id: "post-3",
    username: "sophia_vibe",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    caption: "Finding peace in quiet corners. Coffee, sketchbooks, and afternoon sun ☕🎨 #cozy #sketchbook #artwork #caffeine",
    location: "El Born, Barcelona",
    timestamp: "1 day ago",
    likes: 3120,
    isLiked: false,
    comments: [
      {
        id: "c-4",
        username: "alex_explore",
        text: "I can feel the cozy warmth from here!",
        timestamp: "18 hours ago"
      },
      {
        id: "c-5",
        username: "luna_aurora",
        text: "Let's grab a coffee there next week! ☕",
        timestamp: "12 hours ago"
      }
    ]
  },
  {
    id: "post-4",
    username: "leo_lens",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    caption: "Geometric lines and natural shadows. Minimalist modernism in the heart of Copenhagen 🇩🇰📐 #minimalism #architecture #design",
    location: "Copenhagen, Denmark",
    timestamp: "2 days ago",
    likes: 540,
    isLiked: false,
    comments: []
  }
];

export const INITIAL_STORIES = [
  {
    username: "alex_explore",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    hasUnread: true,
    stories: [
      {
        id: "s-1-1",
        image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=500&q=80",
        caption: "Golden hour glow on the ridge ⛰️🌅"
      },
      {
        id: "s-1-2",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80",
        caption: "Setting up camp for the night! ⛺"
      }
    ]
  },
  {
    username: "luna_aurora",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    hasUnread: true,
    stories: [
      {
        id: "s-2-1",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80",
        caption: "Fittings for the fall show 👗✨"
      }
    ]
  },
  {
    username: "leo_lens",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    hasUnread: true,
    stories: [
      {
        id: "s-3-1",
        image: "https://images.unsplash.com/photo-1543536448-d209d2d13a1c?auto=format&fit=crop&w=500&q=80",
        caption: "Neon light trails in Shibuya 🏎️🏮"
      }
    ]
  },
  {
    username: "emma_growth",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    hasUnread: false,
    stories: [
      {
        id: "s-4-1",
        image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=500&q=80",
        caption: "Morning yoga routine done 🧘‍♀️🌿"
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "n-1",
    type: "like",
    username: "alex_explore",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    message: "liked your post: \"Finding peace in quiet corners...\"",
    timestamp: "5 mins ago",
    read: false
  },
  {
    id: "n-2",
    type: "comment",
    username: "luna_aurora",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    message: "commented: \"Let's grab a coffee there next week! ☕\"",
    timestamp: "12 mins ago",
    read: false
  },
  {
    id: "n-3",
    type: "follow",
    username: "leo_lens",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    message: "started following you.",
    timestamp: "2 hours ago",
    read: true
  },
  {
    id: "n-4",
    type: "like",
    username: "emma_growth",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    message: "liked your comment: \"I can feel the cozy warmth...\"",
    timestamp: "1 day ago",
    read: true
  }
];
