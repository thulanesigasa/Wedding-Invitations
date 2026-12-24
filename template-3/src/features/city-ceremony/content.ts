export const wedding = {
  names: 'Leila and Sizwe',
  day: 'Saturday, 16 October 2027',
  venue: 'Foundry Hall',
  district: 'Braamfontein, Johannesburg',
  arrival: '16:00',
  dateUtc: '20271016T140000Z',
  endUtc: '20271016T215900Z',
  rsvpDeadline: '18 September 2027',
};
export const event = {
  uid:'leila-sizwe-city-ceremony-20271016@wedding-invitations.local',
  startUtc:wedding.dateUtc, endUtc:wedding.endUtc,
  summary:wedding.names+' wedding celebration',
  location:wedding.venue+', '+wedding.district,
};
export const timeline = [
  {time:'16:00', title:'Doors open', detail:'Find your seat and enjoy a welcome drink.'},
  {time:'16:30', title:'The ceremony', detail:'We make our promises beneath the city skyline.'},
  {time:'17:15', title:'A toast to us', detail:'Cocktails, photographs and a little live jazz.'},
  {time:'18:30', title:'Dinner together', detail:'A long table of good food and familiar faces.'},
  {time:'20:30', title:'After dark', detail:'The lights come down and the dance floor opens.'},
];
export const faqs = [
 {q:'What should I wear?',a:'City formal. A suit, cocktail dress or polished separates are perfect. Choose shoes that make dancing easy.'},
 {q:'Can I bring a guest?',a:'Please follow the names on your invitation. The response form lets you confirm one or two invited guests.'},
 {q:'What about dietary or access needs?',a:'Include them when preparing your RSVP, then share your response directly with us so we can make arrangements.'},
 {q:'Is parking available?',a:'Allow time for travel and use the venue’s designated parking. We recommend arranging a shared ride home after the reception.'},
];
