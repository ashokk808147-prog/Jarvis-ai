import React from 'react';

export default function MobileAppShell() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 sm:p-8 font-sans">
      {/* Mobile Device Mockup Container (visual aid for desktop browsers) */}
      <div className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-gray-900 flex flex-col h-[800px] max-h-[85vh] relative">
        
        {/* Notch simulation */}
        <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-3xl w-1/2 mx-auto z-20"></div>

        {/* Header */}
        <header className="bg-emerald-600 pt-12 pb-6 px-6 text-white shadow-md relative z-10">
          <h1 className="text-2xl font-bold tracking-tight">Mobile Web App</h1>
          <p className="text-emerald-100 text-sm mt-1">Ready for your Android phone</p>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-6 flex flex-col items-center justify-center space-y-8 bg-gray-50 overflow-y-auto">
          
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
          </div>

          <div className="text-center space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">How to install</h2>
            <div className="text-gray-600 text-sm leading-relaxed space-y-2 text-left bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <p>📱 <strong>1.</strong> Open this app&apos;s Share link in Chrome on your phone.</p>
              <p>⋮ <strong>2.</strong> Tap the three-dot menu in the browser.</p>
              <p>➕ <strong>3.</strong> Select &quot;Add to Home screen&quot;.</p>
            </div>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed text-center">
            Even though this is built with web technologies, it will look and act like a native Android app when launched from your home screen.
          </p>

        </div>

        {/* Bottom Actions */}
        <div className="p-6 bg-white border-t border-gray-100">
          <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3.5 px-6 rounded-2xl transition-colors shadow-md">
            What should we build?
          </button>
        </div>

      </div>
    </main>
  );
}
