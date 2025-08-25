import React from 'react';
import ReactDOM from 'react-dom/client';
import SiteHero from './SiteHero.jsx';

function extractBlockInformation(block) {
  const blockInfo = {
    headline: '',
    description: '',
    image: '',
    ctaOrderNow: '',
    ctaHowToOrder: '',
  };

  blockInfo.headline = block
    .querySelector('div div:nth-child(1) > div')
    .textContent.trim();
  blockInfo.description = block
    .querySelector('div div:nth-child(2) > div')
    .textContent.trim();

  const pictureElement = block.querySelector('picture');
  const sourceWebP = pictureElement.querySelector(
    'source[type="image/webp"][media="(min-width: 600px)"]',
  );
  const imgElement = pictureElement.querySelector('img');
  if (sourceWebP) {
    blockInfo.image = sourceWebP.srcset.split(' ')[0];
  } else if (imgElement) {
    blockInfo.image = imgElement.src;
  }

  blockInfo.ctaHowToOrder = block
    .querySelector('div div:nth-child(4) > div')
    .textContent.trim();

  blockInfo.ctaOrderNow = block
    .querySelector('div div:nth-child(3) > div')
    .textContent.trim();
  return blockInfo;
}

export default function decorate(block) {
  const blockData = extractBlockInformation(block);
  console.log('Block Data:', blockData);
  
  const heroSection = document.createElement('section');
  heroSection.className = 'hero';

  const root = ReactDOM.createRoot(heroSection);
  root.render(<SiteHero data={blockData} />);

  block.textContent = '';
  block.append(heroSection);
}
