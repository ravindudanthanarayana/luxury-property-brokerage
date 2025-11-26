
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Property, JournalArticle } from './types';

export const BRAND_NAME = 'CAVANTI';
export const TAGLINE = 'Experience the Art of Fine Living';

export const PROPERTIES: Property[] = [
  {
    id: 'p1',
    name: 'The Azure Cliffside',
    tagline: 'Where the ocean meets the sky.',
    location: 'Malibu, CA',
    price: 12500000,
    category: 'Coastal',
    beds: 5,
    baths: 6,
    sqft: 6500,
    description: 'A cantilevered masterpiece suspended above the Pacific, defining modern coastal luxury.',
    longDescription: 'Carved into the cliffside, The Azure Cliffside offers an uninterrupted dialogue with the ocean. Floor-to-ceiling thermal glass walls dissolve the barrier between shelter and storm. The interiors feature raw poured concrete warmed by reclaimed teak joinery and radiant limestone floors. A private funicular leads directly to a secluded cove.',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop'
    ],
    features: ['Private Funicular', 'Infinity Pool', 'Smart Home Integration', 'Geothermal Heating']
  },
  {
    id: 'p2',
    name: 'Metropolis Penthouse',
    tagline: 'The city at your feet.',
    location: 'Tribeca, NY',
    price: 18200000,
    category: 'Penthouse',
    beds: 4,
    baths: 4.5,
    sqft: 4200,
    description: 'A triplex sanctuary in the sky with 360-degree views of the metropolis.',
    longDescription: 'Occupying the top three floors of a historic industrial conversion, this penthouse balances grit and grace. Original steel beams frame views of the skyline, while soft travertine finishes calm the senses. The wrap-around terrace features a drought-tolerant garden designed by world-renowned botanists.',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1200&auto=format&fit=crop'
    ],
    features: ['Direct Elevator Access', 'Wrap-around Terrace', 'Chef\'s Kitchen', 'Soundproof Glazing']
  },
  {
    id: 'p3',
    name: 'Villa Tuscana',
    tagline: 'Timeless elegance.',
    location: 'Siena, Italy',
    price: 8900000,
    category: 'Villa',
    beds: 8,
    baths: 8,
    sqft: 9500,
    description: 'A restored 17th-century farmhouse surrounded by ancient olive groves.',
    longDescription: 'Villa Tuscana respects the past while embracing modern comfort. The stone facade has been meticulously preserved, while the interiors have been opened up to create light-filled, airy spaces. An infinity pool projects out over the rolling hills, mirroring the Tuscan sky. Includes a working olive oil press and wine cellar.',
    imageUrl: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1200&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600596542815-3ad196bb67e9?q=80&w=1200&auto=format&fit=crop'
    ],
    features: ['Olive Grove', 'Wine Cellar', 'Guest House', 'Solar Power']
  },
  {
    id: 'p4',
    name: 'The Nordic Glass House',
    tagline: 'Hidden in nature.',
    location: 'Oslo Fjord, Norway',
    price: 4500000,
    category: 'Estate',
    beds: 4,
    baths: 3,
    sqft: 2800,
    description: 'Sustainable architecture that disappears into the surrounding pine forest.',
    longDescription: 'Constructed entirely of blackened timber and glass, this retreat is designed to be invisible from the water. The layout follows the topography of the land, stepping down towards the fjord. Triple-glazed windows ensure year-round comfort, framing the snow-covered pines as living art.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop'
    ],
    features: ['Sauna', 'Private Dock', 'Passive House Certified', 'Timber Construction']
  },
  {
    id: 'p5',
    name: 'Kyoto Pavilion',
    tagline: 'Zen defined.',
    location: 'Kyoto, Japan',
    price: 6900000,
    category: 'Estate',
    beds: 3,
    baths: 3,
    sqft: 3100,
    description: 'A minimalist composition of steel and glass centered around a Zen garden.',
    longDescription: 'Inspired by the Katsura Imperial Villa, this modern interpretation uses slender steel columns to support a floating roof. The boundary between inside and outside is non-existent. Each room opens fully to the central moss garden, creating a home that breathes with the seasons.',
    imageUrl: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?q=80&w=1200&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1598928636135-d146006ff4be?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=1200&auto=format&fit=crop'
    ],
    features: ['Zen Garden', 'Tea Room', 'Shoji Screens', 'Radiant Heating']
  },
  {
    id: 'p6',
    name: 'Desert Monolith',
    tagline: 'Born from the earth.',
    location: 'Joshua Tree, CA',
    price: 3800000,
    category: 'Estate',
    beds: 2,
    baths: 2,
    sqft: 2100,
    description: 'Rammed earth walls rise from the desert floor, blending with the landscape.',
    longDescription: 'This off-grid masterpiece is constructed from the very soil it sits upon. The thick rammed earth walls provide thermal mass, keeping the interior cool in the day and warm at night. A stargazing atrium allows you to sleep under the Milky Way in complete comfort.',
    imageUrl: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop'
    ],
    features: ['Off-grid Solar', 'Stargazing Atrium', 'Rammed Earth', 'Native Landscape']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "The Architecture of Silence",
        date: "April 12, 2025",
        excerpt: "Why space and light are the ultimate luxuries in modern design.",
        image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1200&auto=format&fit=crop",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
                "We are seeing a profound shift in what defines luxury. It is no longer about gold taps or marble floors polished to a mirror finish. It is about texture, authenticity, and connection to the ground beneath our feet."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "Rammed earth, once considered primitive, is now the pinnacle of sustainable high design. It creates a silence within a home that drywall simply cannot replicate. The walls breathe."
            ),
            React.createElement("blockquote", { className: "border-l-2 border-[#2C2A26] pl-6 italic text-xl text-[#2C2A26] my-10 font-serif" },
                "\"True luxury is the absence of noise, both visual and auditory.\""
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "At Cavanti, we select properties that honor their materials. We look for homes where the architecture frames nature, rather than dominating it."
            )
        )
    },
    {
        id: 2,
        title: "Biophilic Interiors",
        date: "March 28, 2025",
        excerpt: "Blurring the line between the garden and the living room.",
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1200&auto=format&fit=crop",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "Humans spend 90% of their time indoors. Biophilic design is the architectural response to this reality—an attempt to bring the biological benefits of nature into our built environments."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "It is not just about potting plants. It is about lighting that follows the circadian rhythm, airflow that mimics a breeze, and natural fractals in material patterns."
            )
        )
    },
    {
        id: 3,
        title: "The New Urbanism",
        date: "March 15, 2025",
        excerpt: "How density and silence can coexist in the modern city.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "The city is often synonymous with chaos. But a new wave of architects is creating pockets of absolute stillness within the metropolis."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "Through acoustic engineering, triple glazing, and internal courtyards, these homes offer a retreat from the city while being in the center of it. It is the ultimate luxury: to be connected, yet apart."
            )
        )
    }
];
