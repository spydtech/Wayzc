import React, { useState, useEffect } from 'react';
import { FaClock } from 'react-icons/fa';

const CountdownTimer = () => {
  const [days, setDays] = useState(45);
  const [hours, setHours] = useState(12);
  const [minutes, setMinutes] = useState(30);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev > 0) return prev - 1;
        
        setMinutes(prev => {
          if (prev > 0) return prev - 1;
          
          setHours(prev => {
            if (prev > 0) return prev - 1;
            
            setDays(prev => {
              if (prev > 0) return prev - 1;
              clearInterval(timer);
              return 0;
            });
            return 23;
          });
          return 59;
        });
        return 59;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Minutes' },
    { value: seconds, label: 'Seconds' }
  ];

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-3">
        <FaClock className="text-blue-600" />
        Launching Soon
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
        {timeUnits.map((unit, index) => (
          <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 text-center shadow-lg border border-blue-100">
            <div className="text-5xl font-bold text-blue-800 mb-2">{unit.value}</div>
            <div className="text-gray-600 font-medium">{unit.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;