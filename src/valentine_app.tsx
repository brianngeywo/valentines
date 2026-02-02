import React, { useEffect, useRef, useState } from 'react';

// Define keyframes and styles in a CSS-in-JS approach
const styles = {
    floatAnimation: `
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(10deg); }
    }
    .animate-float {
      animation: float 3s ease-in-out infinite;
    }
  `,
    fadeInAnimation: `
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fade-in {
      animation: fadeIn 0.5s ease-out;
    }
  `,
    containerStyles: `
    .valentine-container {
      min-height: 100vh;
      overflow-x: hidden;
    }
  `
};

const ValentineApp: React.FC = () => {
    const [yesPressed, setYesPressed] = useState(false);
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
    const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);
    const [noClicks, setNoClicks] = useState(0);
    const [noButtonSize, setNoButtonSize] = useState(1); // Changed from yesButtonSize to noButtonSize

    const noButtonRef = useRef<HTMLButtonElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Generate initial hearts for the background
    useEffect(() => {
        const newHearts = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 20 + 10
        }));
        setHearts(newHearts);
    }, []);

    const handleYesClick = () => {
        setYesPressed(true);
        // Create floating hearts animation
        const newHearts = [...hearts];
        for (let i = 0; i < 10; i++) {
            newHearts.push({
                id: hearts.length + i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 20 + 15
            });
        }
        setHearts(newHearts);
    };

    const handleNoHover = () => {
        const button = noButtonRef.current;
        if (!button) return;

        const rect = button.getBoundingClientRect();
        const padding = 20; // keep away from screen edge

        const maxX = window.innerWidth / 2 - rect.width - padding;
        const maxY = window.innerHeight / 2 - rect.height - padding;

        const x = (Math.random() * 2 - 1) * maxX;
        const y = (Math.random() * 2 - 1) * maxY;

        setNoPosition({ x, y });
        setNoClicks(prev => prev + 1);

        if (noClicks >= 5) {
            document.addEventListener('mousemove', followCursorWithDistance);
        }
    };

    const followCursorWithDistance = (e: MouseEvent) => {
        if (!noButtonRef.current || !containerRef.current) return;

        const container = containerRef.current;
        const button = noButtonRef.current;
        const rect = container.getBoundingClientRect();
        const buttonRect = button.getBoundingClientRect();

        // Calculate button center
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;

        // Calculate distance between cursor and button center
        const dx = e.clientX - buttonCenterX;
        const dy = e.clientY - buttonCenterY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Minimum distance to maintain between cursor and button
        const minDistance = 100; // Fixed distance instead of relative to button size

        if (distance < minDistance) {
            // Move button away from cursor
            const angle = Math.atan2(dy, dx);
            const moveDistance = minDistance - distance;

            // Calculate new button position in pixels relative to container
            const currentX = parseFloat(noPosition.x.toString());
            const currentY = parseFloat(noPosition.y.toString());

            // Convert current position to pixels
            const currentXPixels = (currentX / 100) * rect.width;
            const currentYPixels = (currentY / 100) * rect.height;

            // Calculate new position in pixels (move away from cursor)
            const moveX = Math.cos(angle + Math.PI) * moveDistance; // Opposite direction
            const moveY = Math.sin(angle + Math.PI) * moveDistance; // Opposite direction

            let newXPixels = currentXPixels + moveX;
            let newYPixels = currentYPixels + moveY;

            // Constrain to container bounds (with buffer for button size)
            const buttonWidth = buttonRect.width;
            const buttonHeight = buttonRect.height;

            const minX = -rect.width / 2 + buttonWidth;
            const maxX = rect.width / 2 - buttonWidth;
            const minY = -rect.height / 2 + buttonHeight;
            const maxY = rect.height / 2 - buttonHeight;

            newXPixels = Math.max(minX, Math.min(maxX, newXPixels));
            newYPixels = Math.max(minY, Math.min(maxY, newYPixels));

            // Convert back to percentage for consistent rendering
            const newXPercent = (newXPixels / rect.width) * 100;
            const newYPercent = (newYPixels / rect.height) * 100;

            setNoPosition({
                x: newXPercent,
                y: newYPercent
            });
        }
    };

    const resetNoButton = () => {
        setNoPosition({ x: 0, y: 0 });
        setNoClicks(0);
        setNoButtonSize(1); // Reset size
        document.removeEventListener('mousemove', followCursorWithDistance);
    };

    // Clean up event listener
    useEffect(() => {
        return () => {
            document.removeEventListener('mousemove', followCursorWithDistance);
        };
    }, []);

    return (
        <>
            {/* Add animations to head */}
            <style>
                {styles.floatAnimation}
                {styles.fadeInAnimation}
                {styles.containerStyles}
            </style>

            <div
                ref={containerRef}
                className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 flex flex-col items-center justify-center p-4 overflow-hidden relative valentine-container"
            >
                {/* Floating hearts background */}
                {hearts.map(heart => (
                    <div
                        key={heart.id}
                        className="absolute animate-float"
                        style={{
                            left: `${heart.x}%`,
                            top: `${heart.y}%`,
                            animationDelay: `${heart.id * 0.2}s`,
                            animationDuration: `${3 + (heart.id % 5)}s`
                        }}
                    >
                        <HeartSVG size={heart.size} />
                    </div>
                ))}

                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-10 max-w-md w-full text-center border-4 border-pink-200 relative z-10">
                    {!yesPressed ? (
                        <>
                            {/* Header with cute SVG */}
                            <div className="mb-8">
                                <div className="flex justify-center mb-6">
                                    <HeartSVG size={80} className="text-red-400 animate-pulse" />
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold text-pink-700 mb-2">
                                    Happy Valentine's Day! 💝
                                </h1>
                                <p className="text-lg text-pink-600 mb-6">
                                    Will you be my Valentine?
                                </p>
                            </div>

                            {/* Question with cute couple SVG */}
                            <div className="mb-10">
                                <div className="flex justify-center mb-4">
                                    <CoupleSVG />
                                </div>
                                <p className="text-xl font-semibold text-gray-800">
                                    You make my heart skip a beat!
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12 relative">
                                <button
                                    onClick={handleYesClick}
                                    className="px-10 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold text-xl rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 z-20"
                                >
                                    <span>Yes!</span>
                                    <HeartSVG size={24} className="text-white" />
                                </button>

                                <button
                                    ref={noButtonRef}
                                    onMouseEnter={handleNoHover}
                                    onClick={resetNoButton}
                                    className="px-10 py-4 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 font-bold text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 z-10"
                                    style={{
                                        transform: `translate(${noPosition.x}%, ${noPosition.y}%) scale(${noButtonSize})`,
                                        transition: noClicks >= 5 ? 'all 0.1s ease' : 'all 0.3s ease',
                                        position: 'relative'
                                    }}
                                >
                                    {noClicks < 3 ? 'No' : noClicks < 5 ? 'Are you sure?' : 'Please? 🥺'}
                                </button>
                            </div>

                            {/* Instruction hint */}
                            {noClicks > 0 && noClicks < 5 && (
                                <p className="text-sm text-pink-600 mt-6 animate-pulse">
                                    The "No" button is getting shy! Try clicking it...
                                </p>
                            )}

                            {noClicks >= 5 && (
                                <p className="text-sm text-pink-600 mt-6 animate-pulse">
                                    Catch me if you can! 💘
                                </p>
                            )}
                        </>
                    ) : (
                        /* Success screen */
                        <div className="animate-fade-in">
                            <div className="flex justify-center mb-8">
                                <CelebrationSVG />
                            </div>
                            <h2 className="text-4xl font-bold text-pink-700 mb-6">
                                Yay! You made my day! 💖
                            </h2>
                            <p className="text-xl text-gray-700 mb-10">
                                I'm so happy you said yes! Let's make this Valentine's Day special!
                            </p>
                            <div className="mb-8">
                                <BearWithHeartsSVG />
                            </div>
                            <button
                                onClick={() => {
                                    setYesPressed(false);
                                    resetNoButton();
                                }}
                                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                            >
                                Ask me again!
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="mt-10 text-center text-pink-500 text-sm">
                    <p>Made with 💝 for Valentine's Day 2025</p>
                    <p className="mt-1">Click around for surprises!</p>
                </footer>
            </div>
        </>
    );
};

// All SVG components remain exactly the same...
// [Keep all the SVG components exactly as they were in your original code]

// Heart SVG Component
const HeartSVG: React.FC<{ size?: number; className?: string }> = ({ size = 40, className = '' }) => (
    <svg
        className={`fill-current ${className}`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
);

// Couple SVG Component
const CoupleSVG: React.FC = () => (
    <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Girl */}
        <circle cx="40" cy="50" r="20" fill="#FBCFE8" />
        <path d="M40 70 L40 100" stroke="#FB7185" strokeWidth="4" />
        <path d="M40 80 L20 70" stroke="#FB7185" strokeWidth="4" />
        <path d="M40 80 L60 70" stroke="#FB7185" strokeWidth="4" />
        <path d="M40 100 L20 120" stroke="#FB7185" strokeWidth="4" />
        <path d="M40 100 L60 120" stroke="#FB7185" strokeWidth="4" />

        {/* Boy */}
        <circle cx="80" cy="50" r="20" fill="#93C5FD" />
        <path d="M80 70 L80 100" stroke="#3B82F6" strokeWidth="4" />
        <path d="M80 80 L60 70" stroke="#3B82F6" strokeWidth="4" />
        <path d="M80 80 L100 70" stroke="#3B82F6" strokeWidth="4" />
        <path d="M80 100 L60 120" stroke="#3B82F6" strokeWidth="4" />
        <path d="M80 100 L100 120" stroke="#3B82F6" strokeWidth="4" />

        {/* Heart between them */}
        <path d="M55 45 C60 35 70 35 75 45 C80 55 65 65 60 70 C55 65 40 55 45 45 C50 35 60 35 65 45" fill="#FB7185" />

        {/* Floating hearts */}
        <path d="M30 30 Q32 25 35 30 Q38 35 35 40 Q32 45 30 40 Q27 35 30 30" fill="#FCA5A5" />
        <path d="M90 30 Q92 25 95 30 Q98 35 95 40 Q92 45 90 40 Q87 35 90 30" fill="#93C5FD" />
    </svg>
);

// Celebration SVG Component
const CelebrationSVG: React.FC = () => (
    <svg
        width="140"
        height="140"
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Center heart */}
        <path d="M70 105 L55 90 C40 75 35 60 40 45 C45 30 60 25 70 35 C80 25 95 30 100 45 C105 60 100 75 85 90 L70 105" fill="#FB7185" />

        {/* Sparkles */}
        <circle cx="30" cy="40" r="5" fill="#FBBF24" />
        <circle cx="110" cy="40" r="5" fill="#FBBF24" />
        <circle cx="50" cy="20" r="4" fill="#60A5FA" />
        <circle cx="90" cy="20" r="4" fill="#60A5FA" />
        <circle cx="20" cy="70" r="6" fill="#A78BFA" />
        <circle cx="120" cy="70" r="6" fill="#A78BFA" />

        {/* Confetti */}
        <rect x="25" y="100" width="8" height="8" rx="2" transform="rotate(45 25 100)" fill="#34D399" />
        <rect x="100" y="110" width="6" height="6" rx="1" transform="rotate(30 100 110)" fill="#F472B6" />
        <rect x="115" y="90" width="7" height="7" rx="1" transform="rotate(60 115 90)" fill="#F59E0B" />
        <rect x="40" y="115" width="5" height="5" rx="1" transform="rotate(15 40 115)" fill="#8B5CF6" />
    </svg>
);

// Bear with hearts SVG Component
const BearWithHeartsSVG: React.FC = () => (
    <svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Bear body */}
        <circle cx="50" cy="60" r="30" fill="#D97706" />
        <circle cx="50" cy="35" r="25" fill="#D97706" />

        {/* Ears */}
        <circle cx="35" cy="20" r="8" fill="#D97706" />
        <circle cx="65" cy="20" r="8" fill="#D97706" />
        <circle cx="35" cy="20" r="4" fill="#FBBF24" />
        <circle cx="65" cy="20" r="4" fill="#FBBF24" />

        {/* Eyes */}
        <circle cx="40" cy="30" r="3" fill="#1F2937" />
        <circle cx="60" cy="30" r="3" fill="#1F2937" />

        {/* Nose */}
        <circle cx="50" cy="40" r="3" fill="#1F2937" />

        {/* Mouth */}
        <path d="M45 45 Q50 50 55 45" stroke="#1F2937" strokeWidth="2" />

        {/* Hearts around bear */}
        <path d="M20 50 Q22 45 25 50 Q28 55 25 60 Q22 65 20 60 Q17 55 20 50" fill="#FB7185" />
        <path d="M80 50 Q82 45 85 50 Q88 55 85 60 Q82 65 80 60 Q77 55 80 50" fill="#FB7185" />
        <path d="M50 15 Q52 10 55 15 Q58 20 55 25 Q52 30 50 25 Q47 20 50 15" fill="#FB7185" />
        <path d="M50 90 Q52 85 55 90 Q58 95 55 100 Q52 105 50 100 Q47 95 50 90" fill="#FB7185" />
    </svg>
);

export default ValentineApp;