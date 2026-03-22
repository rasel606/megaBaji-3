// services/contentService.js
// This service would typically fetch content from an API
// For now, we'll use static data as in the original HTML

export const getServices = () => {
  return [
    {
      id: 1,
      title: 'Casino',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/CASINO-1.png'
    },
    {
      id: 2,
      title: 'Slots',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/SLOTS.png'
    },
    {
      id: 3,
      title: 'Sports',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/SPORTS.png'
    },
    {
      id: 4,
      title: 'Table',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/TABLE.png'
    },
    {
      id: 5,
      title: 'Crash',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/CRASH.png'
    },
    {
      id: 6,
      title: 'Fishing',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/FISHING.png'
    },
    {
      id: 7,
      title: 'Lottery',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/Lottery.png'
    },
    {
      id: 8,
      title: 'Arcade',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/ARCADE.png'
    }
  ];
};

export const getWhyItems = () => {
  return [
    {
      id: 1,
      title: 'Free Agent Account',
      image: 'https://superbajipartner.com/wp-content/uploads/2025/02/1.png',
      description: 'Quick set up your free Superbaji agent account with ease and independence.',
      gradient: 'linear-gradient(180deg, #1e3c72 0%, #2a5298 100%)',
      titleGradient: 'linear-gradient(45deg, #61e2ca 0%, #85faa4 45%)'
    },
    // Add other items similarly
  ];
};