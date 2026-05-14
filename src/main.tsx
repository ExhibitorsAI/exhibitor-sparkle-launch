import { createRoot } from 'react-dom/client'
import App from './App.tsx'

// Fonts: load only the weights the design system specifies.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/source-serif-4/300.css'
import '@fontsource/source-serif-4/400.css'
import '@fontsource/source-serif-4/400-italic.css'

import './index.css'

createRoot(document.getElementById("root")!).render(<App />);
