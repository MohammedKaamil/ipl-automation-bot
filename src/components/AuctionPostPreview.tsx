import { forwardRef, useState } from "react";
import { Player } from "@/data/auctionPlayers";
import { Team } from "@/data/teamData";

interface AuctionPostPreviewProps {
  player: Player | null;
  team: Team | null;
  price: string;
}

export const AuctionPostPreview = forwardRef<HTMLDivElement, AuctionPostPreviewProps>(
  ({ player, team, price }, ref) => {
    const [logoError, setLogoError] = useState(false);

    if (!player || !team) {
      return (
        <div className="aspect-square bg-gradient-to-br from-card to-background rounded-xl flex items-center justify-center border border-border/50">
          <div className="text-center p-8">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-muted to-background flex items-center justify-center border-2 border-border/30">
              <svg className="w-12 h-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-muted-foreground font-medium text-lg">Select a player and team</p>
            <p className="text-muted-foreground/60 text-sm mt-1">to preview your post</p>
          </div>
        </div>
      );
    }

    const formatPrice = (priceStr: string) => {
      const num = parseFloat(priceStr);
      if (isNaN(num) || num === 0) return "0";
      if (num < 1) return `${(num * 100).toFixed(0)} LAKH`;
      return `${num}`;
    };

    const displayPrice = formatPrice(price);
    const priceUnit = parseFloat(price) < 1 ? "" : "CR";

    return (
      <div
        ref={ref}
        className="aspect-square rounded-xl overflow-hidden relative"
        style={{
          background: `linear-gradient(180deg, ${team.gradientFrom}20 0%, #0a0f1a 40%, #0a0f1a 60%, ${team.gradientTo}20 100%)`,
        }}
      >
        {/* Background Wave Patterns */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`waveGrad1-${team.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={team.primaryColor} stopOpacity="0.4" />
              <stop offset="100%" stopColor={team.primaryColor} stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id={`waveGrad2-${team.id}`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={team.secondaryColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={team.secondaryColor} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {/* Top Waves */}
          <path
            d="M-50,150 Q100,80 250,150 T550,150 L550,0 L-50,0 Z"
            fill={`url(#waveGrad1-${team.id})`}
          />
          <path
            d="M-50,180 Q125,100 250,180 T550,180 L550,0 L-50,0 Z"
            fill={`url(#waveGrad2-${team.id})`}
          />
          {/* Bottom Waves */}
          <path
            d="M-50,350 Q100,420 250,350 T550,350 L550,500 L-50,500 Z"
            fill={`url(#waveGrad1-${team.id})`}
          />
          <path
            d="M-50,380 Q125,450 250,380 T550,380 L550,500 L-50,500 Z"
            fill={`url(#waveGrad2-${team.id})`}
          />
        </svg>

        {/* IPL Auction Badge - Top Right */}
        <div className="absolute top-5 right-5 z-20">
          <div 
            className="px-4 py-2 rounded-lg border"
            style={{ 
              background: 'rgba(255,255,255,0.08)',
              borderColor: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)'
            }}
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-semibold text-white/50 tracking-wider">TATA</span>
              <span 
                className="font-display font-bold text-xl tracking-tight"
                style={{ color: team.primaryColor }}
              >
                IPL
              </span>
            </div>
            <div className="text-[8px] text-white/40 text-center tracking-[0.2em] -mt-0.5">AUCTION</div>
          </div>
        </div>

        {/* Glow Effect Behind Player */}
        <div 
          className="absolute top-[8%] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl opacity-30"
          style={{ background: team.primaryColor }}
        />

        {/* Player Image Container */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 z-10">
          <div className="relative">
            {/* Outer Ring */}
            <div 
              className="absolute -inset-3 rounded-full opacity-40"
              style={{
                border: `3px solid ${team.primaryColor}`,
              }}
            />
            
            {/* Main Circle */}
            <div 
              className="relative w-40 h-40 rounded-full overflow-hidden"
              style={{
                border: `5px solid ${team.primaryColor}`,
                boxShadow: `0 0 50px ${team.primaryColor}50, inset 0 0 40px ${team.primaryColor}20`,
              }}
            >
              <div 
                className="w-full h-full flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(180deg, ${team.primaryColor}40 0%, ${team.gradientTo}60 100%)`,
                }}
              >
                <span 
                  className="font-display text-5xl font-bold tracking-tight"
                  style={{ color: team.textColor }}
                >
                  {player.firstName.charAt(0)}{player.surname.charAt(0)}
                </span>
              </div>
            </div>

            {/* Country Badge */}
            <div 
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full font-bold text-xs tracking-wider"
              style={{ 
                background: team.primaryColor,
                color: team.textColor,
                boxShadow: `0 4px 15px ${team.primaryColor}60`
              }}
            >
              {player.country.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Player Name */}
        <div className="absolute top-[48%] left-1/2 -translate-x-1/2 text-center z-10 w-full px-6">
          <h2 
            className="font-display text-4xl font-bold tracking-wide uppercase"
            style={{ 
              color: '#FFFFFF',
              textShadow: `0 0 40px ${team.primaryColor}80, 0 2px 4px rgba(0,0,0,0.5)` 
            }}
          >
            {player.firstName}
          </h2>
          <h3 
            className="font-display text-2xl font-semibold tracking-[0.15em] uppercase mt-0.5"
            style={{ color: 'rgba(255,255,255,0.7)' }}
          >
            {player.surname}
          </h3>
        </div>

        {/* Sold To Section */}
        <div className="absolute top-[62%] left-1/2 -translate-x-1/2 z-10 w-full">
          <div className="flex flex-col items-center gap-2">
            {/* SOLD TO Label */}
            <div 
              className="px-8 py-1.5 font-display text-sm font-bold tracking-[0.3em]"
              style={{ 
                background: `linear-gradient(90deg, transparent, ${team.primaryColor}30, transparent)`,
                color: 'rgba(255,255,255,0.8)'
              }}
            >
              SOLD TO
            </div>
            
            {/* Team Name and Logo */}
            <div className="flex items-center gap-3 mt-1">
              {!logoError && (
                <img 
                  src={team.logoUrl} 
                  alt={team.name}
                  className="w-10 h-10 object-contain"
                  onError={() => setLogoError(true)}
                />
              )}
              <div 
                className="font-display text-xl font-bold uppercase tracking-wide"
                style={{ color: team.primaryColor }}
              >
                {team.name}
              </div>
            </div>
          </div>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 z-10">
          <div 
            className="px-12 py-4 rounded-xl"
            style={{
              background: `linear-gradient(135deg, ${team.primaryColor}, ${team.gradientTo})`,
              boxShadow: `0 15px 50px ${team.primaryColor}50`,
            }}
          >
            <div className="flex items-baseline justify-center gap-1">
              <span 
                className="text-2xl font-bold"
                style={{ color: team.textColor }}
              >
                ₹
              </span>
              <span 
                className="font-display text-5xl font-bold tracking-tight"
                style={{ color: team.textColor }}
              >
                {displayPrice}
              </span>
              {priceUnit && (
                <span 
                  className="text-2xl font-bold ml-1"
                  style={{ color: team.textColor }}
                >
                  {priceUnit}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Branding */}
        <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center z-10">
          <span className="text-[10px] text-white/30 font-semibold tracking-wider">IPLT20.COM</span>
          <span className="text-[10px] text-white/30 font-semibold tracking-wider">#TATAIPLAuction</span>
        </div>
      </div>
    );
  }
);

AuctionPostPreview.displayName = "AuctionPostPreview";
