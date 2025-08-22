import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Dot } from 'recharts';
// import { ArrowRight } from 'lucide-react';

// --- Helper Types & Interfaces ---
interface ConfettiPiece {
  id: number;
  style: React.CSSProperties;
}

interface ChartData {
  name: string;
  growth: number;
  fullDate: string;
}

// --- Splash Screen Component ---
const SplashScreen: React.FC = () => {
    return (
        <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
            <h2 className="text-2xl md:text-4xl font-bold text-red-700 animate-slide-up-fade-in">
                PROMISE I DIDN'T MAKE THIS DURING WORK HOURS
            </h2>
        </div>
    );
};


// --- Confetti Component ---
// This component creates the confetti effect when the page loads.
const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const newPieces: ConfettiPiece[] = [];
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
    
    // Generate 150 pieces of confetti
    for (let i = 0; i < 3000; i++) {
      const top = Math.random() * 100; // Starting vertical position
      const left = Math.random() * 100; // Starting horizontal position
      const animDuration = Math.random() * 3 + 4; // Animation duration (4s to 7s)
      const animDelay = Math.random() * 5; // Animation delay (0s to 5s)
      const rotation = Math.random() * 360; // Initial rotation
      const size = Math.random() * 10 + 5; // Size of the confetti piece

      newPieces.push({
        id: i,
        style: {
          position: 'absolute',
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          top: `${-top}%`, // Start off-screen
          left: `${left}%`,
          opacity: 1,
          transform: `rotate(${rotation}deg)`,
          animation: `fall ${animDuration}s linear ${animDelay}s forwards`,
        },
      });
    }
    setPieces(newPieces);
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
      {pieces.map(piece => <div key={piece.id} style={piece.style} />)}
    </div>
  );
};

// --- Custom Dot for the "Met Allen" point ---
const CustomizedDot: React.FC<any> = (props) => {
    const { cx, cy, stroke, payload } = props;
    if (payload.fullDate === '2025-01-15') {
        return (
            <g>
                <circle cx={cx} cy={cy} r={8} stroke={stroke} strokeWidth={2} fill="#8884d8" />
                <circle cx={cx} cy={cy} r={12} stroke="#8884d8" strokeWidth={2} fill="none" className="animate-ping" />
            </g>
        );
    }
    return <Dot cx={cx} cy={cy} r={4} stroke={stroke} strokeWidth={1.5} fill="#fff" />;
};



// --- Main App Component ---
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [showText, setShowText] = useState (false);

  const  handleClick = async () =>{
    console.log("Clicked");
    const result = await fetch("https://prod-29.southeastasia.logic.azure.com:443/workflows/f7ff901ecdec4826add6494a394475d6/triggers/manual/paths/invoke?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=mXeioFxgLh1DqtukgGgnvUm-6QC9_sfTloqG-tLZwxk", 
    {
      method:"POST", 
      headers:{"content-type" : "application/json"}, 
      body: JSON.stringify({"body": "nothing haha"})
    }
    )
    if (result.ok) setShowText(true);
    console.log("Result:", result);
  }

  useEffect(() => {
    // Hide splash screen after 3 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 10000);

    return () => {clearTimeout(timer); clearTimeout(buttonTimer);};
  }, []);

  // Chart data showing growth before and after meeting Allen
  const data: ChartData[] = useMemo(() => [
    { name: 'Oct \'24', growth: 10, fullDate: '2024-10-01' },
    { name: 'Nov \'24', growth: 12, fullDate: '2024-11-01' },
    { name: 'Dec \'24', growth: 15, fullDate: '2024-12-01' },
    { name: 'Jan \'25', growth: 18, fullDate: '2025-01-01' },
    { name: 'Met Allen', growth: 20, fullDate: '2025-01-15' }, // The key date
    { name: 'Feb \'25', growth: 45, fullDate: '2025-02-01' },
    { name: 'Mar \'25', growth: 60, fullDate: '2025-03-01' },
    { name: 'Apr \'25', growth: 85, fullDate: '2025-04-01' },
    { name: 'May \'25', growth: 110, fullDate: '2025-05-01' },
  ], []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative font-sans">
      <Confetti />
      
      {/* Main Content Container */}
      <div className="z-10 text-center flex flex-col items-center gap-12 w-full max-w-5xl">
        
        {/* Title Section */}
        <div className="animate-fade-in-down">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
              THANKS
            </span>
            <span className="ml-4">ALLEN</span>
          </h1>
          <p className="text-gray-400 mt-2 text-lg md:text-xl">Your guidance has made all the difference.</p>
        </div>

        {/* Chart Section */}
        <div className="w-full h-80 md:h-96 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-4 md:p-6 animate-fade-in-up text">
          <h2 className="text-xl font-bold mb-4 text-center">My Growth Journey</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 0, bottom: 25 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis 
                dataKey="name" 
                stroke="#9ca3af" 
                tick={{ fill: '#9ca3af' }} 
                tickLine={{ stroke: '#9ca3af' }}
              />
              <YAxis 
                stroke="#9ca3af" 
                tick={{ fill: '#9ca3af' }}
                tickLine={{ stroke: '#9ca3af' }}
                label={{ value: 'Growth →', angle: -90, position: 'insideLeft', fill: '#9ca3af', dy: -10 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(31, 41, 55, 0.8)',
                  borderColor: '#4b5563',
                  borderRadius: '0.75rem',
                }}
                labelStyle={{ color: '#e5e7eb' }}
              />
              <defs>
                <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Line 
                type="monotone" 
                dataKey="growth" 
                stroke="#8884d8" 
                strokeWidth={3}
                dot={<CustomizedDot />}
                activeDot={{ r: 10 }} 
              />
              <ReferenceLine 
                x="Met Allen" 
                stroke="#4ade80" 
                strokeDasharray="4 4"
                strokeWidth={2}
              >
                 <Legend 
                    content={() => (
                        <div className="text-green-400 bg-gray-900/80 p-2 rounded-md text-sm font-semibold" style={{ transform: 'translateY(-30px)' }}>
                            🚀 The Allen Effect
                        </div>
                    )} 
                    wrapperStyle={{ top: 'auto', left: 'auto', right: 'auto', bottom: 'auto', position: 'relative' }}
                    verticalAlign="top"
                    align="center"
                 />
              </ReferenceLine>
            </LineChart>
          </ResponsiveContainer>
        </div>


      </div>
              {/* Button Section */}
        {showButton && (
          <div className="animate-fade-in-up pt-10" style={{ animationDelay: '0.6s' }}>
            <button 
              onClick={handleClick} 
              className="group inline-flex items-center justify-center px-8 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:bg-red-700 hover:shadow-xl transform hover:-translate-y-1 cursor-pointer animate-wiggle"
            >
              Click Me
            </button>
          </div>
        )}
        {showText && (<div className='pt-10'> <h1> Check your email! </h1></div>)}
    </div>
  );
}

export default App;
