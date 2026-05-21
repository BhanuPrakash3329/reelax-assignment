import { X } from 'lucide-react';

export default function InfoModal({ isOpen, onClose, fieldName, comments }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-96">
        <div className="bg-neutral-900 text-white rounded-xl p-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-base">Comment</h3>
            <button 
              onClick={onClose}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Comments Section */}
          <div className="space-y-4 mb-4">
            {comments.map((comment, idx) => (
              <div key={idx} className="flex gap-3">
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0
                  ${comment.author === 'Teja sri Pondari' ? 'bg-blue-600' : 'bg-purple-600'}`}>
                  {comment.author[0]}
                </div>

                {/* Comment Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">{comment.author}</span>
                    <span className="text-xs text-neutral-500">{comment.time}</span>
                  </div>
                  <p className="text-sm text-neutral-300">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Reply Input */}
          <div className="flex items-center gap-2 pt-3 border-t border-neutral-700">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">
              B
            </div>
            <input
              type="text"
              placeholder="Reply"
              className="flex-1 bg-neutral-800 text-neutral-400 placeholder-neutral-600 px-3 py-2 rounded text-sm outline-none"
            />
            <button className="text-neutral-500 hover:text-neutral-300 transition-colors">
              →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}