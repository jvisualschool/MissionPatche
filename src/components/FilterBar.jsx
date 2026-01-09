import React from 'react';

const FilterBar = ({ options, active, onChange }) => {
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {options.map((option) => (
                <button
                    key={option}
                    onClick={() => onChange(option)}
                    className={`px-8 py-3 rounded-full border-2 text-base font-semibold uppercase tracking-wider transition-all duration-300 
                        ${active === option
                            ? 'bg-[#00d4ff] border-[#00d4ff] text-black shadow-[0_0_20px_rgba(0,212,255,0.4)]'
                            : 'bg-[#0a0a1e] border-[rgba(0,212,255,0.2)] text-white hover:border-[#00d4ff] hover:bg-[rgba(0,212,255,0.1)]'
                        }`}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
