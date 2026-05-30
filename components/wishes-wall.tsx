'use client';

interface Wish {
  id: string;
  name: string;
  message: string;
  color: string;
}

interface WishesWallProps {
  wishes?: Wish[];
}

export function WishesWall({ wishes = [] }: WishesWallProps) {
  const defaultWishes: Wish[] = [
    {
      id: '1',
      name: 'Loved One',
      message:
        'Happy Birthday! You make every moment special with your presence. Wishing you a day filled with joy and laughter.',
      color: 'from-primary/20 to-accent/20',
    },
    {
      id: '2',
      name: 'Dear Friend',
      message:
        'May this year bring you endless happiness, new adventures, and beautiful memories to cherish forever.',
      color: 'from-secondary/20 to-primary/20',
    },
    {
      id: '3',
      name: 'Special Someone',
      message:
        'Another year older, another year wiser, and more wonderful than ever. Have the best birthday ever!',
      color: 'from-accent/20 to-secondary/20',
    },
    {
      id: '4',
      name: 'True Heart',
      message:
        'Your kindness, warmth, and beautiful spirit inspire everyone around you. Happy Birthday to an amazing person!',
      color: 'from-primary/15 to-muted/20',
    },
    {
      id: '5',
      name: 'Close Friend',
      message:
        'Celebrating you today and every day. Thank you for being the wonderful person you are. All the best!',
      color: 'from-accent/15 to-primary/15',
    },
    {
      id: '6',
      name: 'Well Wisher',
      message:
        'May your special day be as beautiful as you are. Wishing you health, happiness, and endless smiles!',
      color: 'from-secondary/15 to-accent/15',
    },
  ];

  const displayWishes = wishes.length > 0 ? wishes : defaultWishes;

  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-secondary/5 to-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Birthday Wishes
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto text-balance">
          Heartfelt messages from loved ones
        </p>

        {/* Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayWishes.map((wish) => (
            <div
              key={wish.id}
              className={`bg-gradient-to-br ${wish.color} backdrop-blur-sm border border-white/30 rounded-2xl p-8 hover:border-white/50 transition-all duration-300 hover:shadow-lg group`}
            >
              {/* Decorative element */}
              <div className="absolute top-4 right-4 text-4xl opacity-20 group-hover:opacity-30 transition-opacity">
                🎂
              </div>

              {/* Message */}
              <p className="text-foreground/90 font-light text-lg leading-relaxed mb-6 text-balance">
                {wish.message}
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-white/20">
                <p className="text-sm font-semibold text-primary">— {wish.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
