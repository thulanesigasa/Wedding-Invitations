import type {CelebrationDate} from '@/lib/calendar';
export const wedding={names:'Amara & Elias',date:'Saturday, 11 September 2027',location:'The Acacia House, Namib Desert',address:'Near Sesriem, Namibia',arrival:'15:00',deadline:'14 August 2027'} as const;
export const event:CelebrationDate={uid:'amara-elias-20270911@desert-promise.invitation',startUtc:'20270911T130000Z',endUtc:'20270911T210000Z',summary:'Amara & Elias — Wedding',location:'The Acacia House, Namib Desert, Namibia'};
export const timeline=[
 {time:'15:00',title:'Arrival at the house',detail:'Fresh lemonade and a quiet moment in the shade.'},
 {time:'16:00',title:'Vows beneath the acacias',detail:'An intimate ceremony looking toward the dunes.'},
 {time:'17:00',title:'A toast to the horizon',detail:'Sunset photographs, drinks and small bites.'},
 {time:'18:30',title:'Supper under canvas',detail:'A long shared table, slow food and good company.'},
 {time:'20:00',title:'Dancing under the stars',detail:'Music and stories by the courtyard until 23:00.'},
] as const;
export const answers=[
 {question:'What should I wear?',answer:'Desert formal: linen, silk and light layers are welcome. Choose shoes suitable for sandy paths, and bring a warm wrap for after sunset.'},
 {question:'Can I bring a companion?',answer:'Please RSVP for the guests named on your invitation. If it includes a companion, choose two guests.'},
 {question:'Is the venue accessible?',answer:'The courtyard and dinner are on level ground. Tell us about any mobility or dietary needs in your RSVP so we can plan ahead.'},
 {question:'Where can I stay?',answer:'Arrange lodging near Sesriem in advance. We will share meeting and transfer details directly with invited guests.'},
 {question:'How do I reply?',answer:'Prepare your response, review it, and copy it to share directly with us. The invitation does not send or save guest information.'},
] as const;
