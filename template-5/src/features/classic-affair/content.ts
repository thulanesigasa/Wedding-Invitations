import type { CelebrationDate } from '@/lib/calendar';

export const wedding = {
  names: 'Elena & James',
  date: 'Saturday, 23 October 2027',
  location: 'The Merewood House, Franschhoek',
  address: 'Franschhoek Valley, Western Cape, South Africa',
  arrival: '15:00',
  deadline: '25 September 2027',
} as const;

export const event: CelebrationDate = {
  uid: 'elena-james-20271023@classic-affair.invitation',
  startUtc: '20271023T130000Z',
  endUtc: '20271023T210000Z',
  summary: 'Elena & James — Wedding',
  location: 'The Merewood House, Franschhoek, Western Cape',
};

export const timeline = [
  {time:'15:00', title:'Guest arrival', detail:'A welcome drink in the courtyard.'},
  {time:'15:30', title:'The ceremony', detail:'Join us in the old stone chapel to exchange our vows.'},
  {time:'16:30', title:'Champagne & photographs', detail:'A toast under the oak trees in the courtyard.'},
  {time:'18:00', title:'The wedding breakfast', detail:'A seated dinner in the dining room.'},
  {time:'20:00', title:'The first dance', detail:'Music and dancing until 23:00.'},
] as const;

export const answers = [
  {question:'What is the dress code?', answer:'Black tie optional. Evening gowns, dark suits and elegant cocktail attire are welcome. The courtyard is cobbled, so please choose comfortable shoes.'},
  {question:'May I bring a guest?', answer:'We can accommodate the guests named on your invitation. If it includes a companion, prepare your RSVP for two.'},
  {question:'Will the celebration be indoors?', answer:'The ceremony and dinner take place indoors. Our champagne reception is planned for the courtyard, weather permitting.'},
  {question:'Where should I stay?', answer:'Franschhoek village offers guesthouses and small hotels. We recommend arranging accommodation and your return transport ahead of the weekend.'},
  {question:'How do I share my RSVP?', answer:'Prepare your reply using the form below, review it, then copy and share it directly with us. This invitation does not transmit your response.'},
] as const;
