import React from 'react';
import type { CharacterProfile } from '../types';

interface ConfigurationPanelProps {
  profile: CharacterProfile;
  setProfile: React.Dispatch<React.SetStateAction<CharacterProfile>>;
  onStartChat: () => void;
  isLoading: boolean;
  isChatStarted: boolean;
  onReset: () => void;
}

// Helper type for the shared handler
type InputChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

const LabeledInput: React.FC<{
  id: keyof CharacterProfile;
  label: string;
  value: string;
  onChange: InputChangeHandler;
  disabled: boolean;
}> = ({ id, label, value, onChange, disabled }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-sm font-medium text-indigo-300 mb-1">
      {label}
    </label>
    <input
      id={id}
      name={id}
      type="text"
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 disabled:opacity-50"
    />
  </div>
);

const LabeledTextarea: React.FC<{
  id: keyof CharacterProfile;
  label: string;
  value: string;
  onChange: InputChangeHandler;
  disabled: boolean;
  rows?: number;
}> = ({ id, label, value, onChange, disabled, rows = 4 }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-sm font-medium text-indigo-300 mb-1">
      {label}
    </label>
    <textarea
      id={id}
      name={id}
      rows={rows}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 disabled:opacity-50"
    />
  </div>
);

const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({
  profile,
  setProfile,
  onStartChat,
  isLoading,
  isChatStarted,
  onReset,
}) => {
  const handleChange: InputChangeHandler = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  return (
    <aside className="w-96 bg-slate-900/80 backdrop-blur-sm border-r border-slate-800 p-6 flex flex-col h-full overflow-y-auto">
      <div className="flex-grow">
        <h2 className="text-2xl font-bold text-indigo-400 mb-6">Character Setup</h2>
        
        <LabeledInput id="botName" label="Bot's Name" value={profile.botName} onChange={handleChange} disabled={isChatStarted} />
        <LabeledInput id="userName" label="Your Name" value={profile.userName} onChange={handleChange} disabled={isChatStarted} />
        <LabeledTextarea id="personality" label="Behavior / Personality" value={profile.personality} onChange={handleChange} disabled={isChatStarted} />
        <LabeledTextarea id="figure" label="Character Figure" value={profile.figure} onChange={handleChange} disabled={isChatStarted} />
        <LabeledTextarea id="relation" label="Relation with Character" value={profile.relation} onChange={handleChange} disabled={isChatStarted} rows={2}/>
        <LabeledTextarea id="scene" label="Roleplay Scene" value={profile.scene} onChange={handleChange} disabled={isChatStarted} />

      </div>
      <div className="mt-auto pt-4">
        {isChatStarted ? (
            <button
                onClick={onReset}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center"
            >
                End Session & Edit
            </button>
        ) : (
            <button
                onClick={onStartChat}
                disabled={isLoading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Initializing...
                    </>
                ) : (
                    'Start Roleplay'
                )}
            </button>
        )}
      </div>
    </aside>
  );
};

export default ConfigurationPanel;