import React from 'react';

const FeaturesPreview = () => {
  const features = [
    {
      icon: '🚀',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-700',
      title: 'Intuitive Collaboration',
      description: 'Work seamlessly with your team in real-time with our powerful collaboration tools.'
    },
    {
      icon: '⚡',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-700',
      title: 'Lightning Fast',
      description: 'Experience blazing fast performance with our optimized architecture and infrastructure.'
    },
    {
      icon: '🔒',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-700',
      title: 'Enterprise Security',
      description: 'Your data is protected with industry-leading security protocols and encryption.'
    }
  ];

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">What to Expect</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className={`${feature.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
              <span className={`text-2xl font-bold ${feature.iconColor}`}>{feature.icon}</span>
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h4>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesPreview;