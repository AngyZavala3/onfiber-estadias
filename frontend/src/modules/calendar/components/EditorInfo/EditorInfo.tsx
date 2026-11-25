import React from 'react';
import './EditorInfo.css';

export interface SupportUser {
  id: string;
  name: string;
  isOnline: boolean;
}

interface EditorInfoProps {
  supportOptions: (string | SupportUser)[];
  selectedSupport?: string;
  onSelectSupport?: (support: string) => void;
}

export const EditorInfo: React.FC<EditorInfoProps> = ({ supportOptions }) => {
  return (
    <div className="editor-card">
      <h4>Soporte Actual</h4>
      <div className="field-group">
        <label>Ver por soporte</label>
        
        <div className="support-chips-container">
          {supportOptions.map((item) => {
            const isObject = typeof item === 'object' && item !== null;
            
            if (isObject && !item.isOnline) return null;

            const id = isObject ? item.id : item;
            const name = isObject ? item.name : item;

            return (
              <div key={id} className="support-chip">
                <span className="online-badge" />
                <span>{name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default EditorInfo;