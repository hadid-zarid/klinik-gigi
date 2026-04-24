import React from 'react';

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 group flex items-center gap-3">
       
       {/* Tooltip / Text Box */}
       <div className="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 origin-right transition-all duration-300 absolute right-16 top-1/2 -translate-y-1/2">
         <div className="bg-white dark:bg-darkCard px-4 py-2 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 whitespace-nowrap">
           <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">Chat via WhatsApp</span>
           {/* arrow pointing right */}
           <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white dark:bg-darkCard rotate-45 border-t border-r border-gray-100 dark:border-gray-800"></div>
         </div>
       </div>

       {/* Floating Button */}
       <a 
         href="https://wa.me/6281234567890?text=Halo%20Lyfe%20Care,%20saya%20ingin%20tanya%20mengenai%20layanan..." 
         target="_blank" 
         rel="noreferrer"
         className="relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-[0_4px_15px_rgba(34,197,94,0.4)] transition-transform hover:scale-110"
       >
         {/* Ping animation effect */}
         <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-30 animate-ping"></span>
         
         {/* WhatsApp SVG Icon */}
         <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zm-5.607 11.238h-.003a5.952 5.952 0 0 1-3.03-.827l-.217-.129-2.256.592.604-2.202-.142-.226a5.94 5.94 0 0 1-.908-3.176c.004-3.284 2.673-5.954 5.962-5.954a5.96 5.96 0 0 1 4.213 1.745 5.945 5.945 0 0 1 1.745 4.218c-.004 3.285-2.673 5.954-5.968 5.954zm3.27-4.475c-.179-.09-1.06-.523-1.224-.582-.164-.06-.284-.09-.404.09-.12.18-.463.582-.568.701-.105.12-.211.135-.39.045-.179-.09-.757-.279-1.442-.89-.533-.475-.893-1.06-1.002-1.24-.105-.18-.012-.277.078-.367.081-.081.18-.21.27-.315.09-.105.12-.18.18-.3.06-.12.03-.225-.015-.315-.045-.09-.404-.975-.554-1.335-.147-.35-.295-.302-.404-.307-.101-.005-.221-.005-.34-.005-.12 0-.315.045-.48.225-.165.18-.63.615-.63 1.5s.645 1.74 7.35 1.935c1.035.3 1.71.48 2.295.615.585.135 1.11.12 1.53-.06.45-.195 1.44-1.875.24-.225z"/>
         </svg>
       </a>
    </div>
  );
};

export default WhatsAppButton;
