import React from 'react';
interface Props { page: number; totalPages: number; onPageChange: (p: number) => void; }
const PaginationControls: React.FC<Props> = ({ page, totalPages, onPageChange }) => (
    <div className="flex items-center gap-2">
        <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="px-3 py-1 rounded-full border border-gray-300 text-xs text-gray-700 hover:bg-gray-100 disabled:opacity-50">prev</button>
        {/* Simple Number Display for now */}
        {[...Array(Math.min(3, totalPages))].map((_, i) => (
             <button 
                key={i} 
                onClick={() => onPageChange(i + 1)}
                className={`w-8 h-8 flex items-center justify-center rounded-full border text-xs ${page === i + 1 ? 'border-black bg-black text-white' : 'border-gray-300 hover:bg-gray-50 text-gray-700'}`}
             >
                {i + 1}
             </button>
        ))}
        {totalPages > 3 && <span className="text-xs">...</span>}
        <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="px-3 py-1 rounded-full border border-gray-300 text-xs text-gray-700 hover:bg-gray-100 disabled:opacity-50">next</button>
    </div>
);
export default PaginationControls;