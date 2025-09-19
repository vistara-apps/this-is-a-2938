import React from 'react'
import { ArrowRight, Crown } from 'lucide-react'
import { useUser } from '../context/UserContext'

const FeatureCard = ({ 
  icon: Icon, 
  title, 
  description, 
  action, 
  onClick, 
  variant = 'default',
  creditsRequired,
  creditsType 
}) => {
  const { user } = useUser()
  
  const hasEnoughCredits = creditsType ? user.credits[creditsType] >= creditsRequired : true
  const isPremium = variant === 'premium'

  const handleClick = () => {
    if (!isPremium && !hasEnoughCredits) return
    onClick()
  }

  return (
    <div className={`relative bg-bg-secondary rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 cursor-pointer group ${
      isPremium ? 'border-2 border-accent/20' : ''
    } ${!hasEnoughCredits && !isPremium ? 'opacity-75 cursor-not-allowed' : ''}`}
    onClick={handleClick}>
      
      {isPremium && (
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <Crown className="w-4 h-4 text-white" />
        </div>
      )}

      <div className="space-y-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          isPremium ? 'bg-accent/10' : 'bg-primary/10'
        }`}>
          <Icon className={`w-6 h-6 ${isPremium ? 'text-accent' : 'text-primary'}`} />
        </div>

        <div>
          <h3 className="heading1 mb-2">{title}</h3>
          <p className="body text-text-secondary">{description}</p>
        </div>

        {creditsType && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Credits required:</span>
            <span className={`font-medium ${hasEnoughCredits ? 'text-text-primary' : 'text-red-500'}`}>
              {creditsRequired}
            </span>
          </div>
        )}

        <button className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-medium transition-colors ${
          isPremium 
            ? 'bg-accent text-white hover:bg-accent/90' 
            : hasEnoughCredits
              ? 'bg-primary text-white hover:bg-primary/90 group-hover:bg-primary/90'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
        }`}
        disabled={!hasEnoughCredits && !isPremium}>
          <span>{!hasEnoughCredits && !isPremium ? 'Insufficient Credits' : action}</span>
          {(hasEnoughCredits || isPremium) && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  )
}

export default FeatureCard