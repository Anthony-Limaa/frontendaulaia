import React from 'react';
export default function Button({children,onClick,style,disabled}){
  return (
    <button onClick={onClick} disabled={disabled} className="px-4 py-2 rounded-md bg-indigo-600 text-white disabled:opacity-50" style={style}>
      {children}
    </button>
  );
}
