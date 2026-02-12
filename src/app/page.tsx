'use client';

import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState<string>('');
  const [isAnimating, setIsAnimating] = useState(false);

  const messages = [
    '今日のあなたは最高です！✨',
    'できる。絶対にできる！💪',
    'あなたならやれます！🌟',
    '諦めなければ必ず道は開けます 🚀',
    'その調子！前進あるのみ！🔥',
    '素晴らしい！その意気です！⭐',
    '一歩ずつ、確実に進んでいます 🎯',
    'あなたの可能性は無限大！🌈',
    '今この瞬間、最高の自分になろう！💫',
    '困難は成長のチャンス！📈',
    '信じる心が奇跡を起こす！🎪',
    'あなたは思っている以上に強い！🦁',
    '夢に向かって全力疾走！🏃',
    '今日も頑張っている自分を褒めよう！🎉',
    'ポジティブシンキングで道は開ける！🌅',
  ];

  const handleClick = () => {
    setIsAnimating(true);
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMessage);

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-12">
          自分を鼓舞する
        </h1>

        <button
          onClick={handleClick}
          className={`
            px-12 py-6
            text-2xl md:text-3xl font-bold
            bg-white text-purple-600
            rounded-full
            shadow-2xl
            hover:shadow-3xl
            hover:scale-110
            active:scale-95
            transition-all duration-300
            ${isAnimating ? 'animate-pulse' : ''}
          `}
        >
          🎯 押す！
        </button>

        {message && (
          <div
            className={`
            mt-12 p-8
            bg-white/90 backdrop-blur-sm
            rounded-3xl
            shadow-2xl
            max-w-2xl
            ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}
            transition-all duration-500
          `}
          >
            <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              {message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
