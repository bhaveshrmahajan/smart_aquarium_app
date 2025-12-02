import React, { useEffect, useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Mic, MicOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './VoiceAssistant.css';

const VoiceAssistant = ({ onCommand }) => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  const [isWakeWordMode, setIsWakeWordMode] = useState(true);
  const [isCommandMode, setIsCommandMode] = useState(false);

  // Start listening for wake word on mount
  useEffect(() => {
    if (browserSupportsSpeechRecognition && isWakeWordMode) {
      SpeechRecognition.startListening({ continuous: true });
    }
    return () => {
      SpeechRecognition.stopListening();
    };
  }, [browserSupportsSpeechRecognition, isWakeWordMode]);

  useEffect(() => {
    if (transcript) {
      const lowerTranscript = transcript.toLowerCase();
      console.log("Heard:", lowerTranscript);

      // Check for wake words
      if (isWakeWordMode && !isCommandMode) {
        if (lowerTranscript.includes('hello google') || 
            lowerTranscript.includes('hey google') ||
            lowerTranscript.includes('hello aquarium') ||
            lowerTranscript.includes('hey aquarium')) {
          console.log("Wake word detected!");
          setIsCommandMode(true);
          resetTranscript();
          // Give user 5 seconds to say command, then return to wake word mode
          setTimeout(() => {
            setIsCommandMode(false);
            resetTranscript();
          }, 5000);
          return;
        }
      }

      // Process commands when in command mode
      if (isCommandMode) {
        const has = (words) => words.every(w => lowerTranscript.includes(w));

        // Turn all on/off commands
        if (has(['turn', 'all', 'on']) || has(['all', 'on']) || has(['everything', 'on'])) {
          onCommand('all', true);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'all', 'off']) || has(['all', 'off']) || has(['everything', 'off'])) {
          onCommand('all', false);
          setIsCommandMode(false);
          resetTranscript();
        } 
        // Auto mode commands
        else if (has(['auto', 'mode', 'on']) || has(['enable', 'auto']) || has(['start', 'auto'])) {
          onCommand('autoMode', true);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['auto', 'mode', 'off']) || has(['disable', 'auto']) || has(['stop', 'auto'])) {
          onCommand('autoMode', false);
          setIsCommandMode(false);
          resetTranscript();
        }
        // Individual device commands
        else if (has(['turn', 'on', 'light']) || has(['light', 'on'])) {
          onCommand('light', true);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'off', 'light']) || has(['light', 'off'])) {
          onCommand('light', false);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'on', 'pump']) || has(['pump', 'on'])) {
          onCommand('pump', true);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'off', 'pump']) || has(['pump', 'off'])) {
          onCommand('pump', false);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'on', 'backlight']) || has(['backlight', 'on']) || has(['back', 'light', 'on'])) {
          onCommand('backlight', true);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'off', 'backlight']) || has(['backlight', 'off']) || has(['back', 'light', 'off'])) {
          onCommand('backlight', false);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'on', 'air']) || has(['air', 'on'])) {
          onCommand('air', true);
          setIsCommandMode(false);
          resetTranscript();
        } else if (has(['turn', 'off', 'air']) || has(['air', 'off'])) {
          onCommand('air', false);
          setIsCommandMode(false);
          resetTranscript();
        }
      }
    }
  }, [transcript, onCommand, resetTranscript, isWakeWordMode, isCommandMode]);

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="voice-assistant-container">
        <div className="error-message">Voice recognition not supported</div>
      </div>
    );
  }

  const toggleWakeWord = () => {
    setIsWakeWordMode(!isWakeWordMode);
    if (!isWakeWordMode) {
      SpeechRecognition.startListening({ continuous: true });
    } else {
      SpeechRecognition.stopListening();
    }
  };

  return (
    <div className="voice-assistant-container">
      <motion.button 
        className={`mic-button ${isCommandMode ? 'command-mode' : ''} ${isWakeWordMode ? 'listening' : ''}`}
        onClick={toggleWakeWord}
        whileTap={{ scale: 0.9 }}
      >
        {isWakeWordMode ? <Mic size={28} /> : <MicOff size={28} />}
      </motion.button>
      
      <AnimatePresence>
        {isCommandMode && (
          <motion.div 
            className="voice-waves command-waves"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="wave"></div>
            <div className="wave"></div>
            <div className="wave"></div>
          </motion.div>
        )}
        {isWakeWordMode && !isCommandMode && (
          <motion.div 
            className="voice-waves"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="wave slow"></div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="transcript-preview">
        {isCommandMode 
          ? (transcript || "Listening for command...") 
          : isWakeWordMode 
            ? "Say 'Hello Google' or 'Hey Aquarium'" 
            : "Voice assistant disabled"}
      </div>
    </div>
  );
};

export default VoiceAssistant;

