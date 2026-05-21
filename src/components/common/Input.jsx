import { useState } from 'react';
import InfoModal from './InfoModal';

export default function Input({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  required = false,
  infoIcon = false,
  name = '',
  comments = [],
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-neutral-700">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative flex items-center gap-2">
          <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            name={name}
            className={`flex-1 px-3 py-2 border rounded-lg text-neutral-900 placeholder-neutral-400 transition-all text-sm
              ${error ? 'border-red-500 bg-red-50' : 'border-neutral-300 bg-white hover:border-neutral-400'}
              focus:border-primary-500 focus:ring-1 focus:ring-primary-200`}
          />
          {infoIcon && (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex-shrink-0 bg-primary-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-primary-800 transition-colors cursor-pointer"
            >
              i
            </button>
          )}
        </div>
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>

      {/* Info Modal */}
      <InfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        fieldName={label}
        comments={comments}
      />
    </>
  );
}