const credits=[
 {title:'Johannesburg city skyline',author:'Frankbel',source:'https://commons.wikimedia.org/wiki/File:Johannesburg-city-skyline-night.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
 {title:'De Korte Street, Braamfontein',author:'Heather Elke',source:'https://commons.wikimedia.org/wiki/File:De_Korte_Street.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
 {title:'Abandoned Warehouse Buil',author:'Mike van Schoonderwalt',source:'https://www.pexels.com/photo/abandoned-warehouse-buil-5505928/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
 {title:'Charming Wedding Venue in Acworth, Georgia',author:'Mikhael Mayim',source:'https://www.pexels.com/photo/charming-wedding-venue-in-acworth-georgia-29523821/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
 {title:'Minimalist Wedding Rings on Textured Stone Surface',author:'Alexander Mass',source:'https://www.pexels.com/photo/minimalist-wedding-rings-on-textured-stone-surface-31760936/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
];
export default function PhotographyCredits(){
 return <details className="photo-credits shell"><summary>Photography credits</summary><p>Johannesburg and Braamfontein photographs depict the real city. The architecture, wedding interior and ring photographs illustrate the atmosphere of this fictional invitation; they are not the actual venue or couple’s possessions. All photographs have been cropped, colour-adjusted and compressed.</p><ul>{credits.map(credit=><li key={credit.source}><a href={credit.source}>{credit.title}</a> — {credit.author}; <a href={credit.licenseUrl}>{credit.license}</a>.</li>)}</ul></details>
}
