
import React from 'react';
import ThemeLayout from './components/ThemeLayout';
import AgeCalculatorTool from './components/AgeCalculatorTool';
import SeoArticle from './utils/SeoArticle';

const App: React.FC = () => {
  return (
    <ThemeLayout>
      <main className="container mx-auto px-4 py-8 md:py-12">
        <AgeCalculatorTool />
        <div className="mt-16 md:mt-24">
          <SeoArticle />
        </div>
      </main>
    </ThemeLayout>
  );
};

export default App;
