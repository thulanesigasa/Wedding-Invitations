import type { CelebrationDate } from '@/lib/calendar';
export const wedding = {
  names: 'Mila & Daniel',
  date: 'Saturday, 18 September 2027',
  location: 'Aster Ridge Estate, Stellenbosch',
  address: 'Simonsberg Valley, Western Cape, South Africa',
  arrival: '15:30',
  deadline: '21 August 2027'
} as const;
export const event: CelebrationDate = {
  uid: 'mila-daniel-20270918@golden-hour.invitation',
  startUtc: '20270918T133000Z',
  endUtc: '20270918T210000Z',
  summary: 'Mila & Daniel — Wedding',
  location: 'Aster Ridge Estate, Stellenbosch, Western Cape'
};
export const timeline = [
  {time:'15:30', title:'Arrive at the estate', detail:'A welcome drink on the terrace before we take our seats.'},
  {time:'16:00', title:'The ceremony', detail:'Vows under the open sky, looking out across the valley.'},
  {time:'17:30', title:'Cocktails in the vines', detail:'A golden-hour toast as the sun dips behind the ridge.'},
  {time:'19:00', title:'Dinner by candlelight', detail:'Long tables, seasonal food and stories shared together.'},
  {time:'20:30', title:'Dancing after dark', detail:'Stay with us beneath the stars until 23:00.'}
] as const;
export const moments = {
 daylight: {time:'16:00', title:'Vows in the afternoon light', detail:'Find your seat on the terrace at 15:30. We say our vows at 16:00.'},
 evening: {time:'19:00', title:'Dinner beneath the stars', detail:'After a sunset toast at 17:30, we gather for dinner at 19:00.'}
} as const;
export const answers = [
 {question:'What should I wear?', answer:'Garden formal. Warm neutrals and comfortable shoes work beautifully on the terrace and lawn. Bring a light layer for the evening.'},
 {question:'Can I bring someone?', answer:'Please plan for the guests named on your invitation. If your invitation includes a guest, add them when preparing your RSVP.'},
 {question:'Where should I stay?', answer:'Stellenbosch town centre is about 20 minutes from the estate. Guesthouses and hotels near Church Street are convenient for the weekend.'},
 {question:'Is parking available?', answer:'Yes. Follow the signs at the estate entrance to the guest parking area. Arrange a designated driver or pre-book local transport for the return journey.'},
 {question:'How do I share my RSVP?', answer:'Prepare your response below and copy it to share directly with us. No information is submitted through this website.'}
] as const;
