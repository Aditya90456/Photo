/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Gallery from './components/Gallery';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa]" id="app-root">
      <main>
        <Gallery />
      </main>
      <footer className="py-10 text-center text-gray-400 text-sm border-t border-gray-100 mt-12">
        <p>© 2026 Photo Gallery App. All rights reserved.</p>
      </footer>
    </div>
  );
}
