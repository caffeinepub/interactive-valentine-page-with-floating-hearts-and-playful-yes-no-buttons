import { useState } from 'react';
import FloatingHeartsBackground from '../components/valentine/FloatingHeartsBackground';
import HeartExplosion from '../components/valentine/HeartExplosion';
import { useEvasiveNoButton } from '../components/valentine/useEvasiveNoButton';
import { Button } from '../components/ui/button';

/**
 * Main Valentine's Day page component with interactive YES/NO buttons.
 * Displays a romantic prompt, handles button interactions, and shows success state with heart explosion.
 */
export default function ValentinePage() {
  const [accepted, setAccepted] = useState(false);
  const { noButtonRef, noButtonStyle } = useEvasiveNoButton();

  const handleYesClick = () => {
    setAccepted(true);
  };

  return (
    <div className="valentine-container">
      <FloatingHeartsBackground />
      
      <main className="valentine-content">
        {!accepted ? (
          // Question state
          <div className="valentine-question-wrapper">
            <h1 className="valentine-question">
              Will you be my Valentine? 💜
            </h1>
            
            <div className="valentine-buttons-container">
              {/* YES button - stays fixed in normal flow */}
              <Button
                onClick={handleYesClick}
                className="valentine-yes-button"
                size="lg"
              >
                YES 💜
              </Button>
              
              {/* NO button - absolutely positioned, evades interaction */}
              <Button
                ref={noButtonRef}
                className="valentine-no-button"
                variant="outline"
                size="lg"
                style={noButtonStyle}
              >
                NO 😢
              </Button>
            </div>
          </div>
        ) : (
          // Success state
          <div className="valentine-success-wrapper">
            <HeartExplosion />
            
            <h1 className="valentine-success-message">
              Good Choice 😍💜
            </h1>
            
            <div className="valentine-meme-container">
              <img
                src="https://via.placeholder.com/400x300/E9D5FF/9333EA?text=You+Made+My+Day!+💜"
                alt="Cute Valentine meme"
                className="valentine-meme-image"
              />
            </div>
          </div>
        )}
      </main>

      <footer className="valentine-footer">
        <p>
          Built with love using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="valentine-footer-link"
          >
            caffeine.ai
          </a>
        </p>
        <p className="valentine-footer-year">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
