import React from 'react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({ 
  value, 
  onChange, 
  placeholder = "Paste your medical notes here...", 
  disabled = false 
}) => {
  return (
    <div className="form-control">
      <label className="label">
        <span className="label-text font-semibold">Medical Notes</span>
        <span className="label-text-alt">Paste text from medical websites or wikis</span>
      </label>
      <textarea 
        className="textarea textarea-bordered h-32 resize-none" 
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
      <label className="label">
        <span className="label-text-alt">
          {value.length} characters
        </span>
        <span className="label-text-alt">
          {value.split('\n').length} lines
        </span>
      </label>
    </div>
  );
};

export default TextInput;
